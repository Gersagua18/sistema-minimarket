const pool=require('../config/database');

const listar=async()=>{
    return await pool.query(
        `SELECT t.*, 
                COUNT(DISTINCT tu.id_usuario) AS total_usuarios,
                COUNT(DISTINCT a.id_anaquel) AS total_anaqueles,
                COUNT(DISTINCT p.id_producto) FILTER (WHERE p.estado=TRUE) AS total_productos
         FROM tiendas t
         LEFT JOIN tienda_usuario tu ON t.id_tienda=tu.id_tienda AND tu.activo=TRUE
         LEFT JOIN anaqueles a ON t.id_tienda=a.id_tienda AND a.estado=TRUE
         LEFT JOIN productos p ON t.id_tienda=p.id_tienda
         WHERE t.estado=TRUE
         GROUP BY t.id_tienda
         ORDER BY t.nombre`
    );
};

const obtenerPorId=async(id)=>{
    return await pool.query(
        `SELECT t.*, 
                COUNT(DISTINCT tu.id_usuario) AS total_usuarios,
                COUNT(DISTINCT a.id_anaquel) AS total_anaqueles,
                COUNT(DISTINCT p.id_producto) FILTER (WHERE p.estado=TRUE) AS total_productos
         FROM tiendas t
         LEFT JOIN tienda_usuario tu ON t.id_tienda=tu.id_tienda AND tu.activo=TRUE
         LEFT JOIN anaqueles a ON t.id_tienda=a.id_tienda AND a.estado=TRUE
         LEFT JOIN productos p ON t.id_tienda=p.id_tienda
         WHERE t.id_tienda=$1
         GROUP BY t.id_tienda`,
        [id]
    );
};

const obtenerPorSlug=async(slug)=>{
    return await pool.query(
        `SELECT * FROM tiendas WHERE slug=$1 AND estado=TRUE`, [slug]
    );
};

const tiendasPorUsuario=async(idUsuario)=>{
    return await pool.query(
        `SELECT t.*, tu.rol_tienda,
                COUNT(DISTINCT a.id_anaquel) AS total_anaqueles,
                COUNT(DISTINCT p.id_producto) FILTER (WHERE p.estado=TRUE) AS total_productos,
                (SELECT COUNT(*) FROM tienda_usuario tu2 WHERE tu2.id_tienda=t.id_tienda AND tu2.activo=TRUE) AS total_usuarios
         FROM tiendas t
         JOIN tienda_usuario tu ON t.id_tienda=tu.id_tienda
         LEFT JOIN anaqueles a ON t.id_tienda=a.id_tienda AND a.estado=TRUE
         LEFT JOIN productos p ON t.id_tienda=p.id_tienda
         WHERE tu.id_usuario=$1 AND tu.activo=TRUE AND t.estado=TRUE
         GROUP BY t.id_tienda, tu.rol_tienda
         ORDER BY t.nombre`,
        [idUsuario]
    );
};

async function vincularAdminInicial(client, idTienda, currentUserId, adminData) {
    if (!adminData?.email) return;
    const existingUser = await client.query(`SELECT id_usuario FROM usuarios WHERE email=$1`, [adminData.email]);
    let adminUserId;
    if (existingUser.rows.length > 0) {
        adminUserId = existingUser.rows[0].id_usuario;
    } else {
        const rolRes = await client.query(`SELECT id_rol FROM roles WHERE nombre_rol='Trabajador' LIMIT 1`);
        const idRol = rolRes.rows.length > 0 ? rolRes.rows[0].id_rol : 2;
        const newUser = await client.query(
            `INSERT INTO usuarios (id_rol, nombre, email, password_hash) VALUES ($1, $2, $3, $4) RETURNING id_usuario`,
            [idRol, adminData.nombre, adminData.email, adminData.password_hash]
        );
        adminUserId = newUser.rows[0].id_usuario;
    }
    if (adminUserId !== currentUserId) {
        await client.query(
            `INSERT INTO tienda_usuario (id_tienda, id_usuario, rol_tienda) VALUES ($1, $2, 'Administrador') ON CONFLICT DO NOTHING`,
            [idTienda, adminUserId]
        );
    }
}

async function crearAnaquelesIniciales(client, idTienda, shelves) {
    if (!shelves?.length) return;
    for (const shelf of shelves) {
        await client.query(
            `INSERT INTO anaqueles (id_tienda, codigo, nombre) VALUES ($1, $2, $3)`,
            [idTienda, shelf.id, shelf.label]
        );
    }
}

async function crearProductosIniciales(client, idTienda, products) {
    if (!products?.length) return;
    const insertedShelves = await client.query(`SELECT id_anaquel, codigo FROM anaqueles WHERE id_tienda=$1`, [idTienda]);
    const shelfMap = Object.fromEntries(insertedShelves.rows.map(s => [s.codigo, s.id_anaquel]));

    let defaultCat = await client.query(`SELECT id_categoria FROM categorias WHERE id_tienda=$1 LIMIT 1`, [idTienda]);
    if (defaultCat.rows.length === 0) {
        const resCat = await client.query(`INSERT INTO categorias (id_tienda, nombre) VALUES ($1, 'General') RETURNING id_categoria`, [idTienda]);
        defaultCat = { rows: [{ id_categoria: resCat.rows[0].id_categoria }] };
    }

    for (const p of products) {
        const targetShelfId = shelfMap[p.shelfLabel] || null;
        await client.query(
            `INSERT INTO productos (id_tienda, id_categoria, id_anaquel, nombre, codigo, precio)
             VALUES ($1, $2, $3, $4, $5, $6)`,
            [idTienda, defaultCat.rows[0].id_categoria, targetShelfId, p.name, p.barcode || '000000', p.price || 0]
        );
    }
}

const crear = async (tiendaData, shelves, products, currentUserId, adminData) => {
    const client = await pool.connect();
    try {
        await client.query('BEGIN');

        const slug = tiendaData.nombre.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
        const resTienda = await client.query(
            `INSERT INTO tiendas (nombre, slug, direccion) VALUES ($1, $2, $3) RETURNING id_tienda`,
            [tiendaData.nombre, slug, tiendaData.direccion]
        );
        const idTienda = resTienda.rows[0].id_tienda;

        await client.query(
            `INSERT INTO tienda_usuario (id_tienda, id_usuario, rol_tienda) VALUES ($1, $2, 'Propietario')`,
            [idTienda, currentUserId]
        );

        await vincularAdminInicial(client, idTienda, currentUserId, adminData);
        await crearAnaquelesIniciales(client, idTienda, shelves);
        await crearProductosIniciales(client, idTienda, products);

        await client.query('COMMIT');
        return idTienda;
    } catch (error) {
        await client.query('ROLLBACK');
        throw error;
    } finally {
        client.release();
    }
};

module.exports={listar, obtenerPorId, obtenerPorSlug, tiendasPorUsuario, crear};
