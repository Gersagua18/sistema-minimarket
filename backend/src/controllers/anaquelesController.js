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

const guardar = async (req, res) => {
    const { id, idTienda } = req.params;
    const { codigo, nombre, ubicacion, descripcion } = req.body || {};
    if (typeof codigo !== 'string' || !codigo.trim() || typeof nombre !== 'string' || !nombre.trim()) {
        return responder.errorResponse(res, 400, 'Ingresa código y nombre del anaquel');
    }
    if (codigo.trim().length > 30 || nombre.trim().length > 80 ||
        (ubicacion != null && (typeof ubicacion !== 'string' || ubicacion.length > 120)) ||
        (descripcion != null && (typeof descripcion !== 'string' || descripcion.length > 150))) {
        return responder.errorResponse(res, 400, 'Revisa los datos y la longitud de los campos');
    }
    const datos = { codigo: codigo.trim(), nombre: nombre.trim(), ubicacion, descripcion, idTienda };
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
