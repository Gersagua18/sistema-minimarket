const pool=require('../config/database');
const ventasModel=require('../models/ventasModel');
const responder=require('../utils/response');

const { ValidationError, ConflictError } = require('../utils/errors');

function esEnteroPositivoValido(valor) {
    return Number.isSafeInteger(valor) && valor > 0 && valor <= 2147483647;
}

function validarItemsVenta(items) {
    if (!Array.isArray(items) || !items.length) {
        throw new ValidationError('Se requieren productos para registrar la venta');
    }
    for (const item of items) {
        if (!esEnteroPositivoValido(item?.id_producto) || !esEnteroPositivoValido(item?.cantidad)) {
            throw new ValidationError('Producto o cantidad inválidos');
        }
    }
}

function calcularTotalesVenta(items, productos) {
    const detalle = [];
    let subtotalCentimos = 0;
    for (const { id_producto, cantidad } of items) {
        const { nombre, precio } = productos.get(id_producto);
        const importe = Math.round(Number(precio) * 100) * cantidad;
        subtotalCentimos += importe;
        detalle.push({ id_producto, nombre, cantidad, precio_unitario: precio, subtotal: (importe / 100).toFixed(2) });
    }
    const impuesto = Math.round(subtotalCentimos * 18 / 100);
    return {
        detalle,
        subtotal: (subtotalCentimos / 100).toFixed(2),
        igv: (impuesto / 100).toFixed(2),
        total: ((subtotalCentimos + impuesto) / 100).toFixed(2)
    };
}

const registrar = async (req, res) => {
    const { items, metodo_pago } = req.body || {};
    validarItemsVenta(items);

    const { idTienda } = req.params;
    const client = await pool.connect();
    let resultado;
    try {
        await client.query('BEGIN');
        // Bloquear el inventario en el mismo orden aunque los carritos lleguen invertidos.
        const ordenados = [...items].sort((a, b) => a.id_producto - b.id_producto);
        const productos = new Map();
        for (const item of ordenados) {
            const producto = await ventasModel.descontarStock(client, idTienda, item);
            if (!producto) {
                throw new ConflictError('Stock insuficiente o producto no disponible');
            }
            productos.set(item.id_producto, producto);
        }

        const { detalle, subtotal, igv, total } = calcularTotalesVenta(items, productos);
        const { rows: [venta] } = await ventasModel.registrarVenta(client, req.usuario.id_usuario, idTienda, total, metodo_pago);
        for (const linea of detalle) {
            await ventasModel.registrarDetalle(client, venta.id_venta, linea);
        }
        const { rows: [boleta] } = await ventasModel.generarBoleta(client, venta.id_venta, total, igv);
        resultado = { venta, boleta, detalle, subtotal, igv, total };
        await client.query('COMMIT');
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }
    return responder.successResponse(res, 201, 'Venta registrada', resultado);
};

const listar=async(req,res,next)=>{
    try{
        const {limit,offset}=req.query;
        const result=await ventasModel.listarPorTienda(req.params.idTienda, limit||50, offset||0);
        return responder.successResponse(res,200,'Ventas obtenidas',result.rows);
    }catch(e){next(e);}
};

const detalle=async(req,res,next)=>{
    try{
        const result=await ventasModel.obtenerDetalle(req.params.id, req.params.idTienda);
        return responder.successResponse(res,200,'Detalle de venta',result.rows);
    }catch(e){next(e);}
};

const ventasHoy=async(req,res,next)=>{
    try{
        const result=await ventasModel.ventasDelDia(req.params.idTienda);
        return responder.successResponse(res,200,'Ventas del día',result.rows);
    }catch(e){next(e);}
};

module.exports={registrar, listar, detalle, ventasHoy};
