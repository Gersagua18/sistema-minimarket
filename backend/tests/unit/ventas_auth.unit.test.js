const pool = require('../../src/config/database');
const ventasModel = require('../../src/models/ventasModel');
const ventasController = require('../../src/controllers/ventasController');
const protegerRuta = require('../../src/middlewares/authMiddleware');
const { ValidationError, ConflictError, UnauthorizedError } = require('../../src/utils/errors');

describe('Pruebas unitarias · Backend Mercalink (PU-01 a PU-06)', () => {
    beforeEach(() => {
        vi.restoreAllMocks();
    });

    it('PU-01: rechaza carrito vacio con ValidationError sin abrir conexion a BD', async () => {
        const connectSpy = vi.spyOn(pool, 'connect');
        const req = { body: { items: [] }, params: { idTienda: '1' }, usuario: { id_usuario: 1 } };
        const res = {};

        await expect(ventasController.registrar(req, res)).rejects.toBeInstanceOf(ValidationError);
        expect(connectSpy).not.toHaveBeenCalled();
    });

    it('PU-02: rechaza cantidades limite invalidas (0, -1, 1.5, overflow) antes de consultar BD', async () => {
        const connectSpy = vi.spyOn(pool, 'connect');
        const invalidPayloads = [
            [{ id_producto: 1, cantidad: 0 }],
            [{ id_producto: 1, cantidad: -1 }],
            [{ id_producto: 1, cantidad: 1.5 }],
            [{ id_producto: 1, cantidad: 2147483648 }],
            [{ id_producto: 0, cantidad: 1 }]
        ];

        for (const items of invalidPayloads) {
            const req = { body: { items }, params: { idTienda: '1' }, usuario: { id_usuario: 1 } };
            await expect(ventasController.registrar(req, {})).rejects.toBeInstanceOf(ValidationError);
        }
        expect(connectSpy).not.toHaveBeenCalled();
    });

    it('PU-03: calcula subtotal, IGV 18% y total en centimos usando precios de BD (ignora precio del cliente)', async () => {
        const fakeClient = {
            query: vi.fn().mockResolvedValue({ rows: [] }),
            release: vi.fn()
        };
        vi.spyOn(pool, 'connect').mockResolvedValue(fakeClient);
        vi.spyOn(ventasModel, 'descontarStock')
            .mockResolvedValueOnce({ nombre: 'Leche Evaporada CP06', precio: '4.50' })
            .mockResolvedValueOnce({ nombre: 'Arroz Extra 1kg Lab', precio: '5.20' });
        vi.spyOn(ventasModel, 'registrarVenta').mockResolvedValue({ rows: [{ id_venta: 10 }] });
        vi.spyOn(ventasModel, 'registrarDetalle').mockResolvedValue({ rows: [] });
        vi.spyOn(ventasModel, 'generarBoleta').mockResolvedValue({
            rows: [{ id_boleta: 1, id_venta: 10, numero: 'B001-000010', total: '16.76', impuesto: '2.56' }]
        });

        const req = {
            body: {
                items: [
                    { id_producto: 1, cantidad: 2, precio_unitario: 0.01 },
                    { id_producto: 2, cantidad: 1, precio_unitario: 0.01 }
                ],
                metodo_pago: 'Efectivo'
            },
            params: { idTienda: '1' },
            usuario: { id_usuario: 3 }
        };
        const res = {
            status: vi.fn().mockReturnThis(),
            json: vi.fn().mockReturnThis()
        };

        await ventasController.registrar(req, res);

        expect(res.status).toHaveBeenCalledWith(201);
        const payload = res.json.mock.calls[0][0];
        expect(payload.data.subtotal).toBe('14.20');
        expect(payload.data.igv).toBe('2.56');
        expect(payload.data.total).toBe('16.76');
        expect(fakeClient.release).toHaveBeenCalledTimes(1);
    });

    it('PU-04: rechaza items duplicados en el mismo carrito si superan stock y ejecuta ROLLBACK', async () => {
        const fakeClient = {
            query: vi.fn().mockResolvedValue({ rows: [] }),
            release: vi.fn()
        };
        vi.spyOn(pool, 'connect').mockResolvedValue(fakeClient);
        // Stock disponible = 3; primera linea pide 2 (ok), segunda linea del mismo producto pide 2 (falla)
        vi.spyOn(ventasModel, 'descontarStock')
            .mockResolvedValueOnce({ nombre: 'Leche Evaporada CP06', precio: '4.50' })
            .mockResolvedValueOnce(undefined);

        const req = {
            body: {
                items: [
                    { id_producto: 5, cantidad: 2 },
                    { id_producto: 5, cantidad: 2 }
                ]
            },
            params: { idTienda: '1' },
            usuario: { id_usuario: 3 }
        };

        await expect(ventasController.registrar(req, {})).rejects.toBeInstanceOf(ConflictError);
        expect(fakeClient.query).toHaveBeenCalledWith('ROLLBACK');
        expect(fakeClient.release).toHaveBeenCalledTimes(1);
    });

    it('PU-05: genera numero de boleta unico con formato B001-XXXXXX basado en idVenta', async () => {
        const fakeClient = {
            query: vi.fn().mockResolvedValue({
                rows: [{ id_boleta: 1, id_venta: 7, numero: 'B001-000007', total: '16.76', impuesto: '2.56' }]
            })
        };

        const result = await ventasModel.generarBoleta(fakeClient, 7, '16.76', '2.56');
        expect(fakeClient.query).toHaveBeenCalledWith(
            expect.stringContaining('INSERT INTO boletas'),
            [7, 'B001-000007', '16.76', '2.56']
        );
        expect(result.rows[0].numero).toBe('B001-000007');
    });

    it('PU-06: authMiddleware rechaza solicitud sin header Authorization o con Bearer invalido', async () => {
        const next1 = vi.fn();
        await protegerRuta({ headers: {} }, {}, next1);
        expect(next1).toHaveBeenCalledWith(expect.any(UnauthorizedError));

        const next2 = vi.fn();
        await protegerRuta({ headers: { authorization: 'Bearer token.invalido.xyz' } }, {}, next2);
        expect(next2).toHaveBeenCalledWith(expect.any(UnauthorizedError));
    });
});
