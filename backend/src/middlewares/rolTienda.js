const { obtenerRelacion } = require('../models/tiendaUsuarioModel');
const { ForbiddenError } = require('../utils/errors');

function requiereRol(...roles) {
    return async (req, res, next) => {
        const { idTienda } = req.params;
        const { rows } = await obtenerRelacion(idTienda, req.usuario.id_usuario);
        const miembro = rows[0];
        if (!miembro?.activo || !roles.includes(miembro.rol_tienda)) {
            throw new ForbiddenError('No tienes permiso para esta operación en la tienda');
        }
        next();
    };
}

const administrar = requiereRol('Propietario', 'Administrador');
const vender = requiereRol('Propietario', 'Administrador', 'Cajero');
const reponer = requiereRol('Propietario', 'Administrador', 'Reposicion');
const miembro = requiereRol('Propietario', 'Administrador', 'Cajero', 'Reposicion');

module.exports = { administrar, vender, reponer, miembro };
