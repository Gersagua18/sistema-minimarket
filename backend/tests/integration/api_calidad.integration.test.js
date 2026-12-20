const request = require('supertest');

// Forzar ejecucion aislada contra la base de pruebas de Unidad II
process.env.DB_NAME = 'minimarket_calidad_test';

const app = require('../../src/app');
const pool = require('../../src/config/database');

async function loginTienda(slug, email, password = 'Calidad2026!') {
    return request(app)
        .post('/api/auth/tienda/login')
        .send({ slug, email, password });
}

async function getProductByCode(idTienda, codigo) {
    const { rows } = await pool.query(
        `SELECT p.id_producto, p.codigo, p.nombre, p.precio, p.estado, i.stock_actual
         FROM productos p
         LEFT JOIN inventario i ON i.id_producto = p.id_producto
         WHERE p.id_tienda = $1 AND p.codigo = $2`,
        [idTienda, codigo]
    );
    return rows[0];
}

async function setStock(idProducto, stockActual) {
    await pool.query(
        `UPDATE inventario SET stock_actual = $1, fecha_actualizacion = NOW() WHERE id_producto = $2`,
        [stockActual, idProducto]
    );
}

async function countSalesTables() {
    const { rows } = await pool.query(`
        SELECT
            (SELECT count(*)::int FROM ventas) AS ventas,
            (SELECT count(*)::int FROM detalle_ventas) AS detalles,
            (SELECT count(*)::int FROM boletas) AS boletas
    `);
    return rows[0];
}

describe('Pruebas de integracion · API + PostgreSQL minimarket_calidad_test (PI-01 a PI-11 y CP06)', () => {
    let tokenAdminT1;
    let tokenCajeroT1;
    let tokenRepoT1;
    let tokenAdminT2;
    let prodCP06;
    let prodS0;
    let prodOK;
    let prodINA;
    let prodT2;

    beforeAll(async () => {
        const resAdminT1 = await loginTienda('minimarket-central', 'admin.t1@lab.mercalink.test');
        const resCajeroT1 = await loginTienda('minimarket-central', 'cajero.t1@lab.mercalink.test');
        const resRepoT1 = await loginTienda('minimarket-central', 'reposicion.t1@lab.mercalink.test');
        const resAdminT2 = await loginTienda('minimarket-norte', 'admin.t2@lab.mercalink.test');

        tokenAdminT1 = resAdminT1.body?.data?.access_token;
        tokenCajeroT1 = resCajeroT1.body?.data?.access_token;
        tokenRepoT1 = resRepoT1.body?.data?.access_token;
        tokenAdminT2 = resAdminT2.body?.data?.access_token;

        prodCP06 = await getProductByCode(1, 'LAB-T1-CP06');
        prodS0 = await getProductByCode(1, 'LAB-T1-S0');
        prodOK = await getProductByCode(1, 'LAB-T1-OK');
        prodINA = await getProductByCode(1, 'LAB-T1-INA');
        prodT2 = await getProductByCode(2, 'LAB-T2-01');
    });

    afterAll(async () => {
        await pool.end();
    });

    it('PI-01: login de tienda valido retorna 200 con JWT y login invalido retorna 401', async () => {
        const ok = await loginTienda('minimarket-central', 'admin.t1@lab.mercalink.test', 'Calidad2026!');
        expect(ok.status).toBe(200);
        expect(ok.body.data.access_token).toBeTruthy();
        expect(ok.body.data.usuario.tienda_slug).toBe('minimarket-central');

        const bad = await loginTienda('minimarket-central', 'admin.t1@lab.mercalink.test', 'ClaveIncorrecta!');
        expect(bad.status).toBe(401);
    });

    it('PI-02 (CP07): registra venta de 2 productos, descuenta stock y genera boleta consistente', async () => {
        await setStock(prodOK.id_producto, 25);
        await setStock(prodCP06.id_producto, 3);

        const res = await request(app)
            .post('/api/tiendas/1/ventas')
            .set('Authorization', `Bearer ${tokenCajeroT1}`)
            .send({
                items: [
                    { id_producto: prodOK.id_producto, cantidad: 2 },
                    { id_producto: prodCP06.id_producto, cantidad: 1 }
                ],
                metodo_pago: 'Efectivo'
            });

        expect(res.status).toBe(201);
        expect(res.body.data.detalle).toHaveLength(2);
        expect(res.body.data.boleta.numero).toMatch(/^B001-\d{6}$/);

        const okAfter = await getProductByCode(1, 'LAB-T1-OK');
        const cp06After = await getProductByCode(1, 'LAB-T1-CP06');
        expect(okAfter.stock_actual).toBe(23);
        expect(cp06After.stock_actual).toBe(2);
    });

    it('PI-03 / CP06-A: venta igual al stock (3 de 3) aprueba, deja stock en 0 y genera boleta exacta', async () => {
        await setStock(prodCP06.id_producto, 3);

        const res = await request(app)
            .post('/api/tiendas/1/ventas')
            .set('Authorization', `Bearer ${tokenCajeroT1}`)
            .send({
                items: [{ id_producto: prodCP06.id_producto, cantidad: 3 }],
                metodo_pago: 'Efectivo'
            });

        expect(res.status).toBe(201);
        expect(res.body.data.subtotal).toBe('13.50');
        expect(res.body.data.igv).toBe('2.43');
        expect(res.body.data.total).toBe('15.93');

        const after = await getProductByCode(1, 'LAB-T1-CP06');
        expect(after.stock_actual).toBe(0);
    });

    it('PI-03 / CP06-B y CP06-C: venta superior al stock (4 y 5 con stock 3) se rechaza sin alterar BD', async () => {
        for (const cantidad of [4, 5]) {
            await setStock(prodCP06.id_producto, 3);
            const beforeCounts = await countSalesTables();

            const res = await request(app)
                .post('/api/tiendas/1/ventas')
                .set('Authorization', `Bearer ${tokenCajeroT1}`)
                .send({
                    items: [{ id_producto: prodCP06.id_producto, cantidad }],
                    metodo_pago: 'Efectivo'
                });

            expect(res.status).toBe(409);

            const afterProd = await getProductByCode(1, 'LAB-T1-CP06');
            const afterCounts = await countSalesTables();
            expect(afterProd.stock_actual).toBe(3);
            expect(afterCounts).toEqual(beforeCounts);
        }
    });

    it('PI-04: rollback atomico cuando el segundo producto del carrito no tiene stock', async () => {
        await setStock(prodOK.id_producto, 25);
        await setStock(prodS0.id_producto, 0);
        const beforeCounts = await countSalesTables();

        const res = await request(app)
            .post('/api/tiendas/1/ventas')
            .set('Authorization', `Bearer ${tokenCajeroT1}`)
            .send({
                items: [
                    { id_producto: prodOK.id_producto, cantidad: 2 },
                    { id_producto: prodS0.id_producto, cantidad: 1 }
                ],
                metodo_pago: 'Efectivo'
            });

        expect(res.status).toBe(409);
        const okAfter = await getProductByCode(1, 'LAB-T1-OK');
        expect(okAfter.stock_actual).toBe(25);
        expect(await countSalesTables()).toEqual(beforeCounts);
    });

    it('PI-05: concurrencia con stock 3 (dos ventas simultaneas de 3) aprueba exactamente una y rechaza la otra', async () => {
        await setStock(prodCP06.id_producto, 3);
        const beforeCounts = await countSalesTables();

        const [r1, r2] = await Promise.all([
            request(app)
                .post('/api/tiendas/1/ventas')
                .set('Authorization', `Bearer ${tokenCajeroT1}`)
                .send({ items: [{ id_producto: prodCP06.id_producto, cantidad: 3 }] }),
            request(app)
                .post('/api/tiendas/1/ventas')
                .set('Authorization', `Bearer ${tokenCajeroT1}`)
                .send({ items: [{ id_producto: prodCP06.id_producto, cantidad: 3 }] })
        ]);

        const statuses = [r1.status, r2.status].sort((a, b) => a - b);
        expect(statuses).toEqual([201, 409]);

        const afterProd = await getProductByCode(1, 'LAB-T1-CP06');
        const afterCounts = await countSalesTables();
        expect(afterProd.stock_actual).toBe(0);
        expect(afterCounts.ventas).toBe(beforeCounts.ventas + 1);
        expect(afterCounts.boletas).toBe(beforeCounts.boletas + 1);
    });

    it('PI-06: cajero y reposicion reciben 403 al intentar crear productos o anaqueles', async () => {
        for (const token of [tokenCajeroT1, tokenRepoT1]) {
            const resProd = await request(app)
                .post('/api/tiendas/1/productos')
                .set('Authorization', `Bearer ${token}`)
                .send({ codigo: 'NO-AUTH-1', nombre: 'Intento', precio: 1, id_categoria: 1 });
            expect(resProd.status).toBe(403);

            const resAnaq = await request(app)
                .post('/api/tiendas/1/anaqueles')
                .set('Authorization', `Bearer ${token}`)
                .send({ codigo: 'NA-01', nombre: 'Anaquel No Auth' });
            expect(resAnaq.status).toBe(403);
        }
    });

    it('PI-07: aislamiento multitienda bloquea con 403 a admin de Tienda 1 operando ventas/productos de Tienda 2', async () => {
        const resVentasT2 = await request(app)
            .get('/api/tiendas/2/ventas')
            .set('Authorization', `Bearer ${tokenAdminT1}`);
        expect(resVentasT2.status).toBe(403);

        const resProdT2 = await request(app)
            .put(`/api/tiendas/2/productos/${prodT2.id_producto}`)
            .set('Authorization', `Bearer ${tokenAdminT1}`)
            .send({ nombre: 'Intento Cruzado' });
        expect(resProdT2.status).toBe(403);
    });

    it('PI-08 (P08): producto inactivo no sale en catalogo publico, si en /gestion y persiste al reactivarse', async () => {
        const pubBefore = await request(app).get('/api/tiendas/1/productos');
        expect(pubBefore.status).toBe(200);
        expect(pubBefore.body.data.some(p => p.codigo === 'LAB-T1-INA')).toBe(false);

        const gest = await request(app)
            .get('/api/tiendas/1/productos/gestion')
            .set('Authorization', `Bearer ${tokenAdminT1}`);
        expect(gest.status).toBe(200);
        expect(gest.body.data.some(p => p.codigo === 'LAB-T1-INA')).toBe(true);

        const reactivar = await request(app)
            .put(`/api/tiendas/1/productos/${prodINA.id_producto}`)
            .set('Authorization', `Bearer ${tokenAdminT1}`)
            .send({ estado: true });
        expect(reactivar.status).toBe(200);

        const pubAfter = await request(app).get('/api/tiendas/1/productos');
        expect(pubAfter.body.data.some(p => p.codigo === 'LAB-T1-INA')).toBe(true);

        // Restaurar a inactivo para mantener el fixture limpio
        await request(app)
            .put(`/api/tiendas/1/productos/${prodINA.id_producto}`)
            .set('Authorization', `Bearer ${tokenAdminT1}`)
            .send({ estado: false });
    });

    // === Pruebas de auditoria de control de acceso (RNF02) en modulos adicionales ===

    it('PI-09 (Seguridad RNF02): gestion de usuarios de Tienda 2 debe rechazar con 403 a admin de Tienda 1 y cajero de Tienda 1', async () => {
        const resCross = await request(app)
            .get('/api/tiendas/2/usuarios')
            .set('Authorization', `Bearer ${tokenAdminT1}`);
        expect(resCross.status).toBe(403);

        const resCajero = await request(app)
            .get('/api/tiendas/1/usuarios')
            .set('Authorization', `Bearer ${tokenCajeroT1}`);
        expect(resCajero.status).toBe(403);
    });

    it('PI-10 (Seguridad RNF02): dashboard/reportes admin de Tienda 2 debe rechazar con 403 a admin de Tienda 1 y cajero', async () => {
        const resCross = await request(app)
            .get('/api/tiendas/2/dashboard/admin')
            .set('Authorization', `Bearer ${tokenAdminT1}`);
        expect(resCross.status).toBe(403);

        const resCajero = await request(app)
            .get('/api/tiendas/1/dashboard/reportes/ventas')
            .set('Authorization', `Bearer ${tokenCajeroT1}`);
        expect(resCajero.status).toBe(403);
    });

    it('PI-11 (Seguridad RNF02): restock de inventario en Tienda 2 debe rechazar con 403 a admin de Tienda 1 y cajero', async () => {
        const resCross = await request(app)
            .put(`/api/tiendas/2/inventario/productos/${prodT2.id_producto}/restock`)
            .set('Authorization', `Bearer ${tokenAdminT1}`)
            .send({ cantidad: 1, motivo: 'Prueba aislamiento' });
        expect(resCross.status).toBe(403);

        const resCajero = await request(app)
            .put(`/api/tiendas/1/inventario/productos/${prodOK.id_producto}/restock`)
            .set('Authorization', `Bearer ${tokenCajeroT1}`)
            .send({ cantidad: 1, motivo: 'Prueba rol cajero' });
        expect(resCajero.status).toBe(403);
    });
});
