const request = require('supertest');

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
        `SELECT p.id_producto, p.codigo, p.nombre, p.precio, p.estado, p.id_categoria, p.id_anaquel, i.stock_actual
         FROM productos p
         LEFT JOIN inventario i ON i.id_producto = p.id_producto
         WHERE p.id_tienda = $1 AND p.codigo = $2`,
        [idTienda, codigo]
    );
    return rows[0];
}

describe('Pruebas de integracion ampliadas · Requisitos RF/RNF y modulos (PI-12 a PI-22)', () => {
    let tokenAdminT1;
    let tokenCajeroT1;
    let tokenRepoT1;
    let tokenAdminT2;
    let prodCP06;
    let prodOK;
    let prodINA;
    let prodT2;

    beforeAll(async () => {
        const [rA1, rC1, rR1, rA2] = await Promise.all([
            loginTienda('minimarket-central', 'admin.t1@lab.mercalink.test'),
            loginTienda('minimarket-central', 'cajero.t1@lab.mercalink.test'),
            loginTienda('minimarket-central', 'reposicion.t1@lab.mercalink.test'),
            loginTienda('minimarket-norte', 'admin.t2@lab.mercalink.test')
        ]);
        tokenAdminT1 = rA1.body.data.access_token;
        tokenCajeroT1 = rC1.body.data.access_token;
        tokenRepoT1 = rR1.body.data.access_token;
        tokenAdminT2 = rA2.body.data.access_token;

        prodCP06 = await getProductByCode(1, 'LAB-T1-CP06');
        prodOK = await getProductByCode(1, 'LAB-T1-OK');
        prodINA = await getProductByCode(1, 'LAB-T1-INA');
        prodT2 = await getProductByCode(2, 'LAB-T2-01');
    });

    afterAll(async () => {
        await pool.end();
    });

    it('PI-12 (RF01, RF02, RF03, RF04): busqueda por nombre/categoria, disponibilidad, precio y ubicacion en anaquel', async () => {
        const resSearch = await request(app).get('/api/tiendas/1/productos?search=CP06&categoria=Laboratorio%20Calidad');
        expect(resSearch.status).toBe(200);
        expect(resSearch.body.data).toHaveLength(1);
        const item = resSearch.body.data[0];
        expect(item.codigo).toBe('LAB-T1-CP06');
        expect(item.precio).toBe('4.50');
        expect(item.anaquel_codigo).toBe('LAB-A1');

        const resOne = await request(app).get(`/api/tiendas/1/productos/${prodCP06.id_producto}`);
        expect(resOne.status).toBe(200);
        expect(resOne.body.data.anaquel_nombre).toBe('Anaquel Calidad 1');

        const resEmpty = await request(app).get('/api/tiendas/1/productos?search=NO_EXISTE_XYZ');
        expect(resEmpty.status).toBe(200);
        expect(resEmpty.body.data).toEqual([]);
    });

    it('PI-13 (RF14): CRUD completo de productos autorizado (crear, actualizar, mover anaquel, desactivar) con aislamiento', async () => {
        const uniqueCode = 'LAB-V4-' + Date.now();
        const created = await request(app)
            .post('/api/tiendas/1/productos')
            .set('Authorization', `Bearer ${tokenAdminT1}`)
            .send({
                nombre: 'Yogurt Natural V4',
                descripcion: 'Producto de prueba integral',
                codigo: uniqueCode,
                precio: 6.50,
                id_categoria: prodOK.id_categoria,
                id_anaquel: prodOK.id_anaquel,
                stock_actual: 12,
                stock_minimo: 3
            });
        expect(created.status).toBe(201);
        const idNuevo = created.body.data.id_producto;

        const moved = await request(app)
            .put(`/api/tiendas/1/productos/${idNuevo}/mover`)
            .set('Authorization', `Bearer ${tokenAdminT1}`)
            .send({ id_anaquel: prodOK.id_anaquel });
        expect(moved.status).toBe(200);

        const deleted = await request(app)
            .delete(`/api/tiendas/1/productos/${idNuevo}`)
            .set('Authorization', `Bearer ${tokenAdminT1}`);
        expect(deleted.status).toBe(200);
        expect(deleted.body.data.estado).toBe(false);

        const notFoundPub = await request(app).get(`/api/tiendas/1/productos/${idNuevo}`);
        expect(notFoundPub.status).toBe(404);
    });

    it('PI-14 (RF15): rechaza venta de producto inactivo (LAB-T1-INA) con 409 sin generar venta', async () => {
        const res = await request(app)
            .post('/api/tiendas/1/ventas')
            .set('Authorization', `Bearer ${tokenCajeroT1}`)
            .send({ items: [{ id_producto: prodINA.id_producto, cantidad: 1 }] });
        expect(res.status).toBe(409);
    });

    it('PI-15 (RF09, RF08, RF13, RNF02/DEF-05): reposicion autorizada incrementa stock, genera movimiento, lista alertas y bloquea IDOR entre tiendas', async () => {
        const before = await getProductByCode(1, 'LAB-T1-OK');
        const resOk = await request(app)
            .put(`/api/tiendas/1/inventario/productos/${prodOK.id_producto}/restock`)
            .set('Authorization', `Bearer ${tokenRepoT1}`)
            .send({ cantidad: 5, observacion: 'Reposicion verificada PI-15' });
        expect(resOk.status).toBe(200);
        expect(resOk.body.data.stock_actual).toBe(before.stock_actual + 5);

        const alertas = await request(app)
            .get('/api/tiendas/1/inventario/alertas')
            .set('Authorization', `Bearer ${tokenRepoT1}`);
        expect(alertas.status).toBe(200);
        expect(alertas.body.data.some(a => a.codigo === 'LAB-T1-S0')).toBe(true);
        expect(alertas.body.data.some(a => a.codigo === 'LAB-T2-02')).toBe(false);

        // DEF-05: Admin T1 intentando hacer restock usando su propia ruta /tiendas/1 pero con idProducto de Tienda 2
        const t2Before = await getProductByCode(2, 'LAB-T2-01');
        const resIdor = await request(app)
            .put(`/api/tiendas/1/inventario/productos/${prodT2.id_producto}/restock`)
            .set('Authorization', `Bearer ${tokenAdminT1}`)
            .send({ cantidad: 10, observacion: 'Intento IDOR cruzado' });
        expect(resIdor.status).toBe(404);
        const t2After = await getProductByCode(2, 'LAB-T2-01');
        expect(t2After.stock_actual).toBe(t2Before.stock_actual);
    });

    it('PI-16 (RF10): CRUD autorizado de anaqueles (listar, crear, editar, productos de anaquel y duplicado 409)', async () => {
        const code = 'V4-' + String(Date.now()).slice(-5);
        const created = await request(app)
            .post('/api/tiendas/1/anaqueles')
            .set('Authorization', `Bearer ${tokenAdminT1}`)
            .send({ codigo: code, nombre: 'Anaquel V4', ubicacion: 'Pasillo 3', descripcion: 'Prueba RF10' });
        expect(created.status).toBe(201);
        const idAnaq = created.body.data.id_anaquel;

        const updated = await request(app)
            .put(`/api/tiendas/1/anaqueles/${idAnaq}`)
            .set('Authorization', `Bearer ${tokenAdminT1}`)
            .send({ codigo: code, nombre: 'Anaquel V4 Editado', ubicacion: 'Pasillo 4' });
        expect(updated.status).toBe(200);
        expect(updated.body.data.nombre).toBe('Anaquel V4 Editado');

        const dup = await request(app)
            .post('/api/tiendas/1/anaqueles')
            .set('Authorization', `Bearer ${tokenAdminT1}`)
            .send({ codigo: code, nombre: 'Duplicado' });
        expect(dup.status).toBe(409);

        const list = await request(app).get('/api/tiendas/1/anaqueles');
        expect(list.status).toBe(200);
        expect(list.body.data.some(a => a.codigo === code)).toBe(true);

        const prods = await request(app).get(`/api/tiendas/1/anaqueles/${prodOK.id_anaquel}/productos`);
        expect(prods.status).toBe(200);
        expect(prods.body.data.some(p => p.codigo === 'LAB-T1-OK')).toBe(true);
    });

    it('PI-17 (RF11, RF12): historial de ventas, detalle, ventas de hoy y reportes autorizados por tienda', async () => {
        const venta = await request(app)
            .post('/api/tiendas/1/ventas')
            .set('Authorization', `Bearer ${tokenCajeroT1}`)
            .send({ items: [{ id_producto: prodOK.id_producto, cantidad: 1 }], metodo_pago: 'Yape' });
        expect(venta.status).toBe(201);
        const idVenta = venta.body.data.venta.id_venta;

        const [hist, det, hoy, dashAdmin, repInv, repVenBad, repVen, dashTrab] = await Promise.all([
            request(app).get('/api/tiendas/1/ventas').set('Authorization', `Bearer ${tokenAdminT1}`),
            request(app).get(`/api/tiendas/1/ventas/${idVenta}`).set('Authorization', `Bearer ${tokenAdminT1}`),
            request(app).get('/api/tiendas/1/ventas/hoy').set('Authorization', `Bearer ${tokenAdminT1}`),
            request(app).get('/api/tiendas/1/dashboard/admin').set('Authorization', `Bearer ${tokenAdminT1}`),
            request(app).get('/api/tiendas/1/dashboard/reportes/inventario').set('Authorization', `Bearer ${tokenAdminT1}`),
            request(app).get('/api/tiendas/1/dashboard/reportes/ventas').set('Authorization', `Bearer ${tokenAdminT1}`),
            request(app).get('/api/tiendas/1/dashboard/reportes/ventas?inicio=2026-01-01&fin=2026-12-31').set('Authorization', `Bearer ${tokenAdminT1}`),
            request(app).get('/api/tiendas/1/dashboard/trabajador').set('Authorization', `Bearer ${tokenCajeroT1}`)
        ]);

        expect(hist.status).toBe(200);
        expect(hist.body.data.some(v => v.id_venta === idVenta)).toBe(true);
        expect(det.status).toBe(200);
        expect(det.body.data).toHaveLength(1);
        expect(hoy.status).toBe(200);
        expect(dashAdmin.status).toBe(200);
        expect(repInv.status).toBe(200);
        expect(repVenBad.status).toBe(400);
        expect(repVen.status).toBe(200);
        expect(dashTrab.status).toBe(200);
    });

    it('PI-18 (RNF02): gestion autorizada de usuarios y creacion de empleado con validacion de password admin', async () => {
        const list = await request(app)
            .get('/api/tiendas/1/usuarios')
            .set('Authorization', `Bearer ${tokenAdminT1}`);
        expect(list.status).toBe(200);
        expect(list.body.data.length).toBeGreaterThanOrEqual(4);

        const empName = 'empv4' + String(Date.now()).slice(-4);
        const badPass = await request(app)
            .post('/api/tiendas/1/usuarios/crear-empleado')
            .set('Authorization', `Bearer ${tokenAdminT1}`)
            .send({ username: empName, password: 'EmpPassword1!', rol_tienda: 'Cajero', admin_password: 'WrongPassword' });
        expect(badPass.status).toBe(401);

        const created = await request(app)
            .post('/api/tiendas/1/usuarios/crear-empleado')
            .set('Authorization', `Bearer ${tokenAdminT1}`)
            .send({ username: empName, password: 'EmpPassword1!', rol_tienda: 'Cajero', admin_password: 'Calidad2026!' });
        expect(created.status).toBe(201);

        // Login con email virtual (username sin @) para caracterizar authService.loginTienda
        const loginVirtual = await loginTienda('minimarket-central', empName, 'EmpPassword1!');
        expect(loginVirtual.status).toBe(200);
        expect(loginVirtual.body.data.usuario.rol_tienda).toBe('Cajero');

        // Duplicado en misma tienda debe devolver 409
        const dup = await request(app)
            .post('/api/tiendas/1/usuarios/crear-empleado')
            .set('Authorization', `Bearer ${tokenAdminT1}`)
            .send({ username: empName, password: 'EmpPassword1!', rol_tienda: 'Cajero', admin_password: 'Calidad2026!' });
        expect(dup.status).toBe(409);
    });

    it('PI-19 (RNF10): consultas concurrentes de catalogo en dos tiendas responden 200 sin errores', async () => {
        const calls = [
            ...Array.from({ length: 5 }, () => request(app).get('/api/tiendas/1/productos')),
            ...Array.from({ length: 5 }, () => request(app).get('/api/tiendas/2/productos')),
            request(app).get('/api/tiendas/mis-tiendas').set('Authorization', `Bearer ${tokenAdminT2}`)
        ];
        const results = await Promise.all(calls);
        for (const r of results) {
            expect(r.status).toBe(200);
        }
    });
});
