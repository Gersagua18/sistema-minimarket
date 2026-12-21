const jwt = require('jsonwebtoken');

const pool = require('../../src/config/database');
const sesionUsuarioModel = require('../../src/models/sesionUsuarioModel');
const usuariosModel = require('../../src/models/usuariosModel');
const productosModel = require('../../src/models/productosModel');
const ventasModel = require('../../src/models/ventasModel');
const ventasController = require('../../src/controllers/ventasController');
const anaquelesController = require('../../src/controllers/anaquelesController');
const anaquelesModel = require('../../src/models/anaquelesModel');
const protegerRuta = require('../../src/middlewares/authMiddleware');
const { ValidationError, UnauthorizedError } = require('../../src/utils/errors');

describe('Pruebas unitarias ampliadas · Criticos y caracterizacion (PU-09 a PU-20)', () => {
    beforeEach(() => {
        vi.restoreAllMocks();
    });

    it('PU-09: authMiddleware rechaza sesion expirada, usuario inexistente y usuario inactivo', async () => {
        vi.spyOn(jwt, 'verify').mockReturnValue({ id_usuario: 99 });

        // 1. Sesion no activa en BD
        vi.spyOn(sesionUsuarioModel, 'obtenerSesionActivaPorToken').mockResolvedValueOnce({ rows: [] });
        const next1 = vi.fn();
        await protegerRuta({ headers: { authorization: 'Bearer tok1' } }, {}, next1);
        expect(next1).toHaveBeenCalledWith(expect.any(UnauthorizedError));

        // 2. Usuario no encontrado
        vi.spyOn(sesionUsuarioModel, 'obtenerSesionActivaPorToken').mockResolvedValueOnce({ rows: [{ id_sesion: 1 }] });
        vi.spyOn(usuariosModel, 'obtenerUsuarioPorID').mockResolvedValueOnce({ rows: [] });
        const next2 = vi.fn();
        await protegerRuta({ headers: { authorization: 'Bearer tok2' } }, {}, next2);
        expect(next2).toHaveBeenCalledWith(expect.any(UnauthorizedError));

        // 3. Usuario inactivo
        vi.spyOn(sesionUsuarioModel, 'obtenerSesionActivaPorToken').mockResolvedValueOnce({ rows: [{ id_sesion: 1 }] });
        vi.spyOn(usuariosModel, 'obtenerUsuarioPorID').mockResolvedValueOnce({ rows: [{ id_usuario: 99, activo: false }] });
        const next3 = vi.fn();
        await protegerRuta({ headers: { authorization: 'Bearer tok3' } }, {}, next3);
        expect(next3).toHaveBeenCalledWith(expect.any(UnauthorizedError));
    });

    it('PU-10: ventasController.listar, detalle y ventasHoy responden 200 y propagan errores a next', async () => {
        const res = { status: vi.fn().mockReturnThis(), json: vi.fn().mockReturnThis() };
        vi.spyOn(ventasModel, 'listarPorTienda').mockResolvedValueOnce({ rows: [{ id_venta: 1 }] });
        await ventasController.listar({ params: { idTienda: '1' }, query: {} }, res, vi.fn());
        expect(res.status).toHaveBeenCalledWith(200);

        vi.spyOn(ventasModel, 'obtenerDetalle').mockResolvedValueOnce({ rows: [{ id_producto: 1, cantidad: 2 }] });
        await ventasController.detalle({ params: { id: '1', idTienda: '1' } }, res, vi.fn());
        expect(res.status).toHaveBeenCalledWith(200);

        vi.spyOn(ventasModel, 'ventasDelDia').mockResolvedValueOnce({ rows: [{ id_venta: 1 }] });
        await ventasController.ventasHoy({ params: { idTienda: '1' } }, res, vi.fn());
        expect(res.status).toHaveBeenCalledWith(200);

        const nextErr = vi.fn();
        vi.spyOn(ventasModel, 'listarPorTienda').mockRejectedValueOnce(new Error('DB down'));
        await ventasController.listar({ params: { idTienda: '1' }, query: {} }, res, nextErr);
        expect(nextErr).toHaveBeenCalledWith(expect.any(Error));
    });

    it('PU-11: ventasModel.ventasPorTrabajador consulta filtrado por tienda y trabajador', async () => {
        const querySpy = vi.spyOn(pool, 'query').mockResolvedValueOnce({ rows: [{ id_venta: 5 }] });
        const out = await ventasModel.ventasPorTrabajador(1, 4);
        expect(querySpy).toHaveBeenCalledWith(expect.stringContaining('WHERE v.id_tienda=$1 AND v.id_trabajador=$2'), [1, 4]);
        expect(out.rows).toHaveLength(1);
    });

    it('PU-12: productosModel.actualizar rechaza estado no booleano y categoria/anaquel ajenos a la tienda', async () => {
        await expect(
            productosModel.actualizar(1, 1, { estado: 'si' })
        ).rejects.toBeInstanceOf(ValidationError);

        vi.spyOn(pool, 'query').mockResolvedValueOnce({ rowCount: 0, rows: [] });
        await expect(
            productosModel.actualizar(1, 1, { id_categoria: 999 })
        ).rejects.toBeInstanceOf(ValidationError);
    });

    it('PU-13: productosModel.listarPorTienda construye filtros de busqueda, categoria e inactivos', async () => {
        const querySpy = vi.spyOn(pool, 'query').mockResolvedValue({ rows: [] });
        await productosModel.listarPorTienda(1, 'Leche', 'Laboratorio Calidad', false);
        expect(querySpy.mock.calls[0][0]).toContain('p.estado=TRUE');
        expect(querySpy.mock.calls[0][0]).toContain('ILIKE $2');
        expect(querySpy.mock.calls[0][0]).toContain('c.nombre=$3');
        expect(querySpy.mock.calls[0][1]).toEqual([1, '%Leche%', 'Laboratorio Calidad']);

        await productosModel.listarPorTienda(1, '', '', true);
        expect(querySpy.mock.calls[1][0]).not.toContain('p.estado=TRUE');
    });

    it('PU-14: productosModel.crear, obtenerPorId, eliminar y moverAnaquel invocan consultas parametrizadas', async () => {
        const querySpy = vi.spyOn(pool, 'query')
            .mockResolvedValueOnce({ rowCount: 1, rows: [{ '?column?': 1 }] })
            .mockResolvedValueOnce({ rows: [{ id_producto: 99, codigo: 'P-99' }] })
            .mockResolvedValueOnce({ rows: [{ id_producto: 99 }] })
            .mockResolvedValueOnce({ rows: [{ id_producto: 99, estado: false }] })
            .mockResolvedValueOnce({ rowCount: 1, rows: [{ id_producto: 99, id_anaquel: 4 }] });

        const created = await productosModel.crear({
            nombre: 'Prod Test', descripcion: 'Desc', codigo: 'P-99', precio: 5.5,
            id_categoria: 1, id_anaquel: 4, id_tienda: 1, stock_actual: 10, stock_minimo: 2
        });
        expect(created.rows[0].codigo).toBe('P-99');

        const fetched = await productosModel.obtenerPorId(99, 1);
        expect(fetched.rows[0].id_producto).toBe(99);

        const deleted = await productosModel.eliminar(99, 1);
        expect(deleted.rows[0].estado).toBe(false);

        const moved = await productosModel.moverAnaquel(99, 1, 4);
        expect(moved.rowCount).toBe(1);
        expect(querySpy).toHaveBeenCalledTimes(5);
    });

    it('PU-15: anaquelesController.guardar valida campos vacios, longitudes, 404 y duplicado 409', async () => {
        const makeRes = () => ({ status: vi.fn().mockReturnThis(), json: vi.fn().mockReturnThis() });

        const r1 = makeRes();
        await anaquelesController.guardar({ params: { idTienda: '1' }, body: { codigo: '', nombre: 'A' } }, r1);
        expect(r1.status).toHaveBeenCalledWith(400);

        const r2 = makeRes();
        await anaquelesController.guardar({
            params: { idTienda: '1' },
            body: { codigo: 'A'.repeat(31), nombre: 'Nombre valido' }
        }, r2);
        expect(r2.status).toHaveBeenCalledWith(400);

        const r3 = makeRes();
        vi.spyOn(anaquelesModel, 'actualizar').mockResolvedValueOnce({ rowCount: 0, rows: [] });
        await anaquelesController.guardar({
            params: { idTienda: '1', id: '999' },
            body: { codigo: 'X-01', nombre: 'Anaquel X' }
        }, r3);
        expect(r3.status).toHaveBeenCalledWith(404);

        const r4 = makeRes();
        const dupErr = Object.assign(new Error('duplicate'), { code: '23505' });
        vi.spyOn(anaquelesModel, 'crear').mockRejectedValueOnce(dupErr);
        await anaquelesController.guardar({
            params: { idTienda: '1' },
            body: { codigo: 'LAB-A1', nombre: 'Duplicado' }
        }, r4);
        expect(r4.status).toHaveBeenCalledWith(409);
    });

    it('PU-16: tiendasModel.crear ejecuta transaccion con tienda, propietario, admin, anaqueles y productos, y hace ROLLBACK ante error', async () => {
        const tiendasModel = require('../../src/models/tiendasModel');
        const fakeClient = {
            query: vi.fn()
                .mockResolvedValueOnce({ rows: [] }) // BEGIN
                .mockResolvedValueOnce({ rows: [{ id_tienda: 10 }] }) // INSERT tiendas
                .mockResolvedValueOnce({ rows: [] }) // INSERT Propietario
                .mockResolvedValueOnce({ rows: [{ id_usuario: 20 }] }) // SELECT existing admin
                .mockResolvedValueOnce({ rows: [] }) // INSERT Admin
                .mockResolvedValueOnce({ rows: [] }) // INSERT shelf
                .mockResolvedValueOnce({ rows: [{ id_anaquel: 5, codigo: 'N1' }] }) // SELECT shelves
                .mockResolvedValueOnce({ rows: [] }) // SELECT default cat (empty)
                .mockResolvedValueOnce({ rows: [{ id_categoria: 8 }] }) // INSERT General cat
                .mockResolvedValueOnce({ rows: [] }) // INSERT product
                .mockResolvedValueOnce({ rows: [] }), // COMMIT
            release: vi.fn()
        };
        vi.spyOn(pool, 'connect').mockResolvedValueOnce(fakeClient);

        const idTienda = await tiendasModel.crear(
            { nombre: 'Tienda Sur', direccion: 'Av. Sur 100' },
            [{ id: 'N1', label: 'Anaquel N1' }],
            [{ name: 'Jugo', barcode: 'J-01', price: 3.5, shelfLabel: 'N1' }],
            1,
            { email: 'admin.sur@lab.test', nombre: 'Admin Sur', password_hash: 'hash' }
        );
        expect(idTienda).toBe(10);
        expect(fakeClient.query).toHaveBeenCalledWith('COMMIT');
        expect(fakeClient.release).toHaveBeenCalledTimes(1);

        const failClient = {
            query: vi.fn()
                .mockResolvedValueOnce({ rows: [] }) // BEGIN
                .mockRejectedValueOnce(new Error('DB failure')), // INSERT tiendas fails
            release: vi.fn()
        };
        vi.spyOn(pool, 'connect').mockResolvedValueOnce(failClient);
        await expect(tiendasModel.crear({ nombre: 'Fail' }, [], [], 1, null)).rejects.toThrow('DB failure');
        expect(failClient.query).toHaveBeenCalledWith('ROLLBACK');
        expect(failClient.release).toHaveBeenCalledTimes(1);
    });
});
