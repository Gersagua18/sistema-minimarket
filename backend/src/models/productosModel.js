const pool=require('../config/database');

const { ValidationError } = require('../utils/errors');

const listarPorTienda=async(idTienda, search='', categoria='', incluirInactivos=false)=>{
    let q=`SELECT p.id_producto, p.codigo, p.nombre, p.descripcion, p.precio, p.estado,
                  p.id_categoria, c.nombre AS categoria,
                  p.id_anaquel, a.codigo AS anaquel_codigo, a.nombre AS anaquel_nombre,
                  COALESCE(i.stock_actual,0) AS stock_actual,
                  COALESCE(i.stock_minimo,0) AS stock_minimo,
                  p.id_tienda, p.fecha_creacion, p.updated_at
           FROM productos p
           LEFT JOIN categorias c ON p.id_categoria=c.id_categoria
           LEFT JOIN anaqueles a ON p.id_anaquel=a.id_anaquel
           LEFT JOIN inventario i ON p.id_producto=i.id_producto
           WHERE p.id_tienda=$1`;
    if (!incluirInactivos) q += ' AND p.estado=TRUE';
    const params=[idTienda];
    let idx=2;
    if(search){
        q+=` AND (p.nombre ILIKE $${idx} OR p.codigo ILIKE $${idx})`;
        params.push(`%${search}%`);
        idx++;
    }
    if(categoria){
        q+=` AND c.nombre=$${idx}`;
        params.push(categoria);
        idx++;
    }
    q+=` ORDER BY p.nombre`;
    return await pool.query(q, params);
};

const obtenerPorId=async(idProducto, idTienda)=>{
    return await pool.query(
        `SELECT p.*, c.nombre AS categoria, a.codigo AS anaquel_codigo, a.nombre AS anaquel_nombre,
                COALESCE(i.stock_actual,0) AS stock_actual, COALESCE(i.stock_minimo,0) AS stock_minimo
         FROM productos p
         LEFT JOIN categorias c ON p.id_categoria=c.id_categoria
         LEFT JOIN anaqueles a ON p.id_anaquel=a.id_anaquel
         LEFT JOIN inventario i ON p.id_producto=i.id_producto
         WHERE p.id_producto=$1 AND p.id_tienda=$2 AND p.estado`,
        [idProducto, idTienda]
    );
};

async function validarProducto(idTienda, { estado, id_categoria, id_anaquel }) {
    if (estado !== undefined && typeof estado !== 'boolean') {
        throw new ValidationError('El estado debe ser verdadero o falso');
    }
    const { rowCount } = await pool.query(
        `SELECT 1 WHERE ($1::int IS NULL OR EXISTS (
             SELECT 1 FROM categorias WHERE id_categoria=$1 AND id_tienda=$3
         )) AND ($2::int IS NULL OR EXISTS (
             SELECT 1 FROM anaqueles WHERE id_anaquel=$2 AND id_tienda=$3 AND estado
         ))`,
        [id_categoria, id_anaquel, idTienda]
    );
    if (!rowCount) throw new ValidationError('Categoría o anaquel no disponible en esta tienda');
}

const crear = async (data) => {
    const { nombre, descripcion, codigo, precio, id_categoria, id_anaquel, id_tienda,
            stock_actual, stock_minimo, estado = true } = data;
    await validarProducto(id_tienda, data);
    return pool.query(
        `WITH nuevo AS (
            INSERT INTO productos (nombre, descripcion, codigo, precio, id_categoria, id_anaquel, estado, id_tienda)
            VALUES ($1,$2,$3,$4,$5,$6,$7,$8) RETURNING *
         ), existencias AS (
            INSERT INTO inventario (id_producto, stock_actual, stock_minimo)
            SELECT id_producto, $9, $10 FROM nuevo
         )
         SELECT * FROM nuevo`,
        [nombre, descripcion, codigo, precio, id_categoria, id_anaquel, estado, id_tienda,
         stock_actual ?? 0, stock_minimo ?? 0]
    );
};

const actualizar = async (idProducto, idTienda, data) => {
    await validarProducto(idTienda, data);
    const { nombre, descripcion, codigo, precio, id_categoria, id_anaquel, estado } = data;
    return pool.query(
        `UPDATE productos SET
            nombre=COALESCE($1, nombre),
            descripcion=COALESCE($2, descripcion),
            codigo=COALESCE($3, codigo),
            precio=COALESCE($4, precio),
            id_categoria=COALESCE($5, id_categoria),
            id_anaquel=COALESCE($6, id_anaquel),
            estado=COALESCE($7, estado),
            updated_at=NOW()
         WHERE id_producto=$8 AND id_tienda=$9 RETURNING *`,
        [nombre ?? null, descripcion ?? null, codigo ?? null, precio ?? null,
         id_categoria ?? null, id_anaquel ?? null, estado ?? null, idProducto, idTienda]
    );
};

const eliminar = (idProducto, idTienda) => {
    return pool.query(
        `UPDATE productos SET estado=FALSE, updated_at=NOW()
         WHERE id_producto=$1 AND id_tienda=$2 RETURNING *`,
        [idProducto, idTienda]
    );
};

const moverAnaquel = (idProducto, idTienda, idAnaquel) => {
    return pool.query(
        `UPDATE productos SET id_anaquel=$1, updated_at=NOW()
         WHERE id_producto=$2 AND id_tienda=$3 AND EXISTS (
             SELECT 1 FROM anaqueles WHERE id_anaquel=$1 AND id_tienda=$3 AND estado
         ) RETURNING *`,
        [idAnaquel, idProducto, idTienda]
    );
};

module.exports={listarPorTienda, obtenerPorId, crear, actualizar, eliminar, moverAnaquel};
