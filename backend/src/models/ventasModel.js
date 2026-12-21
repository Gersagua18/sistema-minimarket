const pool=require('../config/database');

const registrarVenta=async(client, idTrabajador, idTienda, total, metodoPago)=>{
    return await client.query(
        `INSERT INTO ventas (id_trabajador, fecha, total, metodo_pago, estado, id_tienda)
         VALUES ($1, NOW(), $2, $3, 'Registrada', $4) RETURNING *`,
        [idTrabajador, total, metodoPago || 'Efectivo', idTienda]
    );
};

const registrarDetalle = (client, idVenta, linea) => {
    const { id_producto, cantidad, precio_unitario, subtotal } = linea;
    return client.query(
        `INSERT INTO detalle_ventas (id_venta, id_producto, cantidad, precio_unitario, subtotal)
         VALUES ($1,$2,$3,$4,$5)`,
        [idVenta, id_producto, cantidad, precio_unitario, subtotal]
    );
};

const descontarStock = async (client, idTienda, { id_producto, cantidad }) => {
    const { rows } = await client.query(
        `UPDATE inventario i
         SET stock_actual = i.stock_actual - $1, fecha_actualizacion = NOW()
         FROM productos p
         WHERE i.id_producto = p.id_producto AND p.id_producto = $2
           AND p.id_tienda = $3 AND p.estado AND i.stock_actual >= $1
         RETURNING p.nombre, p.precio`,
        [cantidad, id_producto, idTienda]
    );
    return rows[0];
};

const generarBoleta=async(client, idVenta, total, impuesto)=>{
    // La secuencia de ventas asigna un identificador único incluso entre cajas simultáneas.
    const numero = 'B001-' + String(idVenta).padStart(6, '0');
    return await client.query(
        `INSERT INTO boletas (id_venta, numero, total, impuesto)
         VALUES ($1,$2,$3,$4) RETURNING *`,
        [idVenta, numero, total, impuesto]
    );
};

const listarPorTienda=async(idTienda, limit=50, offset=0)=>{
    return await pool.query(
        `SELECT v.*, 
                CONCAT(u.nombre,' ',u.apellido) AS trabajador,
                b.numero AS boleta_numero
         FROM ventas v
         LEFT JOIN usuarios u ON v.id_trabajador=u.id_usuario
         LEFT JOIN boletas b ON v.id_venta=b.id_venta
         WHERE v.id_tienda=$1
         ORDER BY v.fecha DESC
         LIMIT $2 OFFSET $3`,
        [idTienda, limit, offset]
    );
};

const obtenerDetalle=async(idVenta, idTienda)=>{
    return await pool.query(
        `SELECT dv.*, p.nombre AS producto_nombre, p.codigo AS producto_codigo
         FROM detalle_ventas dv
         JOIN productos p ON dv.id_producto=p.id_producto
         JOIN ventas v ON v.id_venta=dv.id_venta
         WHERE dv.id_venta=$1 AND v.id_tienda=$2`,
        [idVenta, idTienda]
    );
};

const ventasDelDia=async(idTienda)=>{
    return await pool.query(
        `SELECT v.*, CONCAT(u.nombre,' ',u.apellido) AS trabajador
         FROM ventas v
         LEFT JOIN usuarios u ON v.id_trabajador=u.id_usuario
         WHERE v.id_tienda=$1 AND v.fecha::date = CURRENT_DATE
         ORDER BY v.fecha DESC`,
        [idTienda]
    );
};

const ventasPorTrabajador=async(idTienda, idTrabajador)=>{
    return await pool.query(
        `SELECT v.*, b.numero AS boleta_numero
         FROM ventas v
         LEFT JOIN boletas b ON v.id_venta=b.id_venta
         WHERE v.id_tienda=$1 AND v.id_trabajador=$2
         ORDER BY v.fecha DESC
         LIMIT 50`,
        [idTienda, idTrabajador]
    );
};

module.exports={registrarVenta, registrarDetalle, descontarStock, generarBoleta, listarPorTienda, obtenerDetalle, ventasDelDia, ventasPorTrabajador};
