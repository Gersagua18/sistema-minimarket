-- ============================================================================
-- SEMILLA SINTETICA DE LABORATORIO · DOS TIENDAS (FASE 3 / T01 - UNIDAD II)
-- ============================================================================
-- Ejecutar SOLO sobre bases de laboratorio (minimarket_calidad_base / test)
-- despues de aplicar documentacion/calidad/schema_multitienda_sin_datos.sql.
-- Contrasena comun de laboratorio para cuentas @lab.mercalink.test: Calidad2026!
-- ============================================================================

BEGIN;

-- 0. Asegurar catalogo base de roles (instalacion limpia sin respaldo previo)
INSERT INTO roles (id_rol, nombre, descripcion, estado)
VALUES
    (1, 'Administrador', 'Usuario con control total del sistema', TRUE),
    (2, 'Trabajador',    'Usuario encargado de ventas, caja e inventario operativo', TRUE),
    (3, 'Cliente',       'Usuario que consulta productos, precios, stock y ubicacion', TRUE)
ON CONFLICT (nombre) DO NOTHING;

SELECT setval('roles_id_rol_seq', (SELECT COALESCE(MAX(id_rol), 1) FROM roles));

-- 1. Asegurar Tienda 1 (minimarket-central) y Tienda 2 (minimarket-norte)
INSERT INTO tiendas (nombre, slug, direccion, telefono, descripcion, estado)
VALUES
    (
        'MiniMarket Central',
        'minimarket-central',
        'Av. Mariscal Castilla 320, Ilo',
        '953000101',
        'Tienda principal sintetica para pruebas de laboratorio (Unidad II)',
        TRUE
    ),
    (
        'MiniMarket Norte',
        'minimarket-norte',
        'Av. Ejercito 450, Ilo',
        '953000202',
        'Segunda tienda sintetica para pruebas de aislamiento multitienda (Unidad II)',
        TRUE
    )
ON CONFLICT (slug) DO NOTHING;

SELECT setval('tiendas_id_tienda_seq', (SELECT COALESCE(MAX(id_tienda), 1) FROM tiendas));

-- 2. Usuarios sinteticos de laboratorio (bcrypt cost 10 de 'Calidad2026!')
INSERT INTO usuarios (id_rol, nombre, apellido, telefono, email, password_hash, activo)
VALUES
    (1, 'Propietario', 'Central Lab', '900000101', 'propietario.t1@lab.mercalink.test', '$2b$10$gJy2igEXcbuvFwlhsj3pWu2c7ZMkef4uLcnHvxD9WAKMmUI6BscGO', TRUE),
    (1, 'Admin',       'Central Lab', '900000102', 'admin.t1@lab.mercalink.test',       '$2b$10$gJy2igEXcbuvFwlhsj3pWu2c7ZMkef4uLcnHvxD9WAKMmUI6BscGO', TRUE),
    (2, 'Cajero',      'Central Lab', '900000103', 'cajero.t1@lab.mercalink.test',      '$2b$10$gJy2igEXcbuvFwlhsj3pWu2c7ZMkef4uLcnHvxD9WAKMmUI6BscGO', TRUE),
    (2, 'Reposicion',  'Central Lab', '900000104', 'reposicion.t1@lab.mercalink.test',  '$2b$10$gJy2igEXcbuvFwlhsj3pWu2c7ZMkef4uLcnHvxD9WAKMmUI6BscGO', TRUE),
    (1, 'Admin',       'Norte Lab',   '900000201', 'admin.t2@lab.mercalink.test',       '$2b$10$gJy2igEXcbuvFwlhsj3pWu2c7ZMkef4uLcnHvxD9WAKMmUI6BscGO', TRUE),
    (2, 'Cajero',      'Norte Lab',   '900000202', 'cajero.t2@lab.mercalink.test',      '$2b$10$gJy2igEXcbuvFwlhsj3pWu2c7ZMkef4uLcnHvxD9WAKMmUI6BscGO', TRUE)
ON CONFLICT (email) DO NOTHING;

-- 3. Asignar usuarios a sus respectivas tiendas y roles
INSERT INTO tienda_usuario (id_tienda, id_usuario, rol_tienda, activo)
SELECT t.id_tienda, u.id_usuario, v.rol_tienda, TRUE
FROM (VALUES
    ('minimarket-central', 'propietario.t1@lab.mercalink.test', 'Propietario'),
    ('minimarket-central', 'admin.t1@lab.mercalink.test',       'Administrador'),
    ('minimarket-central', 'cajero.t1@lab.mercalink.test',      'Cajero'),
    ('minimarket-central', 'reposicion.t1@lab.mercalink.test',  'Reposicion'),
    ('minimarket-norte',   'admin.t2@lab.mercalink.test',       'Administrador'),
    ('minimarket-norte',   'cajero.t2@lab.mercalink.test',      'Cajero')
) AS v(slug, email, rol_tienda)
JOIN tiendas t  ON t.slug = v.slug
JOIN usuarios u ON u.email = v.email
ON CONFLICT (id_tienda, id_usuario) DO NOTHING;

-- 4. Categorias sinteticas (Tienda 1 y Tienda 2)
INSERT INTO categorias (nombre, descripcion, estado, id_tienda)
SELECT v.nombre, v.descripcion, TRUE, t.id_tienda
FROM (VALUES
    ('minimarket-central', 'Laboratorio Calidad', 'Productos controlados para casos CP06, CP07 y P08'),
    ('minimarket-norte',   'Abarrotes Norte',     'Categoria principal de Tienda 2'),
    ('minimarket-norte',   'Bebidas Norte',       'Categoria de bebidas de Tienda 2')
) AS v(slug, nombre, descripcion)
JOIN tiendas t ON t.slug = v.slug
ON CONFLICT (id_tienda, nombre) DO NOTHING;

-- 5. Anaqueles sinteticos (Tienda 1 y Tienda 2)
INSERT INTO anaqueles (codigo, nombre, ubicacion, descripcion, estado, id_tienda)
SELECT v.codigo, v.nombre, v.ubicacion, v.descripcion, TRUE, t.id_tienda
FROM (VALUES
    ('minimarket-central', 'LAB-A1', 'Anaquel Calidad 1', 'Pasillo 1 - Seccion Lab', 'Anaquel para escenarios de prueba Unidad II'),
    ('minimarket-norte',   'NOR-A1', 'Anaquel Norte 1',   'Pasillo 1 - Norte',       'Anaquel principal de Tienda 2'),
    ('minimarket-norte',   'NOR-A2', 'Anaquel Norte 2',   'Pasillo 2 - Norte',       'Anaquel de bebidas de Tienda 2')
) AS v(slug, codigo, nombre, ubicacion, descripcion)
JOIN tiendas t ON t.slug = v.slug
ON CONFLICT (id_tienda, codigo) DO NOTHING;

-- 6. Productos sinteticos (Tienda 1: stocks 3, 0, 1, 25 e inactivo; Tienda 2: aislamiento)
INSERT INTO productos (id_categoria, id_anaquel, codigo, nombre, descripcion, precio, estado, id_tienda)
SELECT c.id_categoria, a.id_anaquel, v.codigo, v.nombre, v.descripcion, v.precio, v.estado, t.id_tienda
FROM (VALUES
    ('minimarket-central', 'Laboratorio Calidad', 'LAB-A1', 'LAB-T1-CP06', 'Leche Evaporada CP06',   'Producto de prueba con stock exacto 3 para CP06 (limites 3, 4 y 5)', 4.50, TRUE),
    ('minimarket-central', 'Laboratorio Calidad', 'LAB-A1', 'LAB-T1-S0',   'Agua Sin Gas Agotada',   'Producto con stock 0 para validar alerta Agotado y rechazo de venta', 2.00, TRUE),
    ('minimarket-central', 'Laboratorio Calidad', 'LAB-A1', 'LAB-T1-S1',   'Galleta Soda Critica',   'Producto con stock 1 para validar nivel Critico',                     1.50, TRUE),
    ('minimarket-central', 'Laboratorio Calidad', 'LAB-A1', 'LAB-T1-OK',   'Arroz Extra 1kg Lab',    'Producto con stock suficiente (25) para ventas y boletas CP07',       5.20, TRUE),
    ('minimarket-central', 'Laboratorio Calidad', 'LAB-A1', 'LAB-T1-INA',  'Producto Inactivo Lab',  'Producto inactivo para pruebas P08 de reactivacion y catalogo',       9.90, FALSE),
    ('minimarket-norte',   'Abarrotes Norte',     'NOR-A1', 'LAB-T2-01',   'Azucar Rubia 1kg Norte', 'Producto de Tienda 2 para validar aislamiento multitienda',           4.80, TRUE),
    ('minimarket-norte',   'Bebidas Norte',       'NOR-A2', 'LAB-T2-02',   'Gaseosa 500ml Norte',    'Producto de Tienda 2 con stock 3 para pruebas cruzadas',              3.00, TRUE)
) AS v(slug, cat_nombre, anaq_codigo, codigo, nombre, descripcion, precio, estado)
JOIN tiendas t    ON t.slug = v.slug
JOIN categorias c ON c.id_tienda = t.id_tienda AND c.nombre = v.cat_nombre
JOIN anaqueles a  ON a.id_tienda = t.id_tienda AND a.codigo = v.anaq_codigo
ON CONFLICT (id_tienda, codigo) DO NOTHING;

-- 7. Inventario determinista para cada producto sintetico
INSERT INTO inventario (id_producto, stock_actual, stock_minimo)
SELECT p.id_producto, v.stock_actual, v.stock_minimo
FROM (VALUES
    ('minimarket-central', 'LAB-T1-CP06', 3,  5),
    ('minimarket-central', 'LAB-T1-S0',   0,  5),
    ('minimarket-central', 'LAB-T1-S1',   1,  5),
    ('minimarket-central', 'LAB-T1-OK',   25, 5),
    ('minimarket-central', 'LAB-T1-INA',  10, 2),
    ('minimarket-norte',   'LAB-T2-01',   15, 5),
    ('minimarket-norte',   'LAB-T2-02',   3,  5)
) AS v(slug, codigo, stock_actual, stock_minimo)
JOIN tiendas t   ON t.slug = v.slug
JOIN productos p ON p.id_tienda = t.id_tienda AND p.codigo = v.codigo
WHERE NOT EXISTS (
    SELECT 1 FROM inventario i WHERE i.id_producto = p.id_producto
);

COMMIT;
