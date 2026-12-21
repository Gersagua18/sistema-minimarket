const anaquelesModel=require('../models/anaquelesModel');
const responder=require('../utils/response');

const listar=async(req,res,next)=>{
    try{
        const result=await anaquelesModel.listarPorTienda(req.params.idTienda);
        return responder.successResponse(res,200,'Anaqueles obtenidos',result.rows);
    }catch(e){next(e);}
};

const productos=async(req,res,next)=>{
    try{
        const result=await anaquelesModel.productosDeAnaquel(req.params.id, req.params.idTienda);
        return responder.successResponse(res,200,'Productos del anaquel',result.rows);
    }catch(e){next(e);}
};

function esTextoOpcionalValido(valor, maxLen) {
    return valor == null || (typeof valor === 'string' && valor.length <= maxLen);
}

function validarDatosAnaquel(body) {
    const { codigo, nombre, ubicacion, descripcion } = body || {};
    if (typeof codigo !== 'string' || !codigo.trim() || typeof nombre !== 'string' || !nombre.trim()) {
        return { error: 'Ingresa código y nombre del anaquel' };
    }
    const codigoLimpio = codigo.trim();
    const nombreLimpio = nombre.trim();
    if (codigoLimpio.length > 30 || nombreLimpio.length > 80 ||
        !esTextoOpcionalValido(ubicacion, 120) || !esTextoOpcionalValido(descripcion, 150)) {
        return { error: 'Revisa los datos y la longitud de los campos' };
    }
    return { datos: { codigo: codigoLimpio, nombre: nombreLimpio, ubicacion, descripcion } };
}

const guardar = async (req, res) => {
    const { id, idTienda } = req.params;
    const validacion = validarDatosAnaquel(req.body);
    if (validacion.error) {
        return responder.errorResponse(res, 400, validacion.error);
    }
    const datos = { ...validacion.datos, idTienda };
    try {
        const result = id ? await anaquelesModel.actualizar(id, datos) : await anaquelesModel.crear(datos);
        if (!result.rowCount) return responder.errorResponse(res, 404, 'Anaquel no encontrado');
        return responder.successResponse(res, id ? 200 : 201, 'Anaquel guardado', result.rows[0]);
    } catch (error) {
        if (error.code === '23505') return responder.errorResponse(res, 409, 'El código de anaquel ya existe');
        throw error;
    }
};

module.exports = { listar, productos, guardar };
