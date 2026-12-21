--
-- PostgreSQL database dump
--

\restrict Vm8X5KSTHh9gwvablqAr8HwVcsh8QClGMrVHdfHmFrQp8Hr0hWVRdJdgWobvmDA

-- Dumped from database version 18.7
-- Dumped by pg_dump version 18.7

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: fn_actualizar_updated_at(); Type: FUNCTION; Schema: public; Owner: -
--

CREATE FUNCTION public.fn_actualizar_updated_at() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$;


SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: alertas_stock; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.alertas_stock (
    id_alerta integer NOT NULL,
    id_producto integer NOT NULL,
    stock_actual integer NOT NULL,
    stock_minimo integer NOT NULL,
    mensaje character varying(200) NOT NULL,
    fecha_generacion timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    leida boolean DEFAULT false NOT NULL,
    estado character varying(20) DEFAULT 'Pendiente'::character varying NOT NULL,
    updated_at timestamp without time zone,
    CONSTRAINT chk_estado_alerta CHECK (((estado)::text = ANY (ARRAY[('Pendiente'::character varying)::text, ('Revisada'::character varying)::text, ('Resuelta'::character varying)::text])))
);


--
-- Name: alertas_stock_id_alerta_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.alertas_stock_id_alerta_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: alertas_stock_id_alerta_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.alertas_stock_id_alerta_seq OWNED BY public.alertas_stock.id_alerta;


--
-- Name: anaqueles; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.anaqueles (
    id_anaquel integer NOT NULL,
    codigo character varying(30) NOT NULL,
    nombre character varying(80) NOT NULL,
    ubicacion character varying(120),
    descripcion character varying(150),
    estado boolean DEFAULT true NOT NULL,
    fecha_creacion timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp without time zone,
    id_tienda integer NOT NULL
);


--
-- Name: anaqueles_id_anaquel_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.anaqueles_id_anaquel_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: anaqueles_id_anaquel_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.anaqueles_id_anaquel_seq OWNED BY public.anaqueles.id_anaquel;


--
-- Name: boletas; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.boletas (
    id_boleta integer NOT NULL,
    id_venta integer NOT NULL,
    numero character varying(30) NOT NULL,
    fecha_emision timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    total numeric(10,2) NOT NULL,
    impuesto numeric(10,2) DEFAULT 0 NOT NULL,
    CONSTRAINT chk_impuesto_boleta CHECK ((impuesto >= (0)::numeric)),
    CONSTRAINT chk_total_boleta CHECK ((total >= (0)::numeric))
);


--
-- Name: boletas_id_boleta_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.boletas_id_boleta_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: boletas_id_boleta_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.boletas_id_boleta_seq OWNED BY public.boletas.id_boleta;


--
-- Name: categorias; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.categorias (
    id_categoria integer NOT NULL,
    nombre character varying(80) NOT NULL,
    descripcion character varying(150),
    estado boolean DEFAULT true NOT NULL,
    fecha_creacion timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp without time zone,
    id_tienda integer NOT NULL
);


--
-- Name: categorias_id_categoria_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.categorias_id_categoria_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: categorias_id_categoria_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.categorias_id_categoria_seq OWNED BY public.categorias.id_categoria;


--
-- Name: detalle_ventas; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.detalle_ventas (
    id_detalle integer NOT NULL,
    id_venta integer NOT NULL,
    id_producto integer NOT NULL,
    cantidad integer NOT NULL,
    precio_unitario numeric(10,2) NOT NULL,
    subtotal numeric(10,2) NOT NULL,
    CONSTRAINT chk_cantidad_detalle CHECK ((cantidad > 0)),
    CONSTRAINT chk_precio_unitario CHECK ((precio_unitario >= (0)::numeric)),
    CONSTRAINT chk_subtotal CHECK ((subtotal >= (0)::numeric))
);


--
-- Name: detalle_ventas_id_detalle_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.detalle_ventas_id_detalle_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: detalle_ventas_id_detalle_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.detalle_ventas_id_detalle_seq OWNED BY public.detalle_ventas.id_detalle;


--
-- Name: imagenes_productos; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.imagenes_productos (
    id_imagen integer NOT NULL,
    id_producto integer NOT NULL,
    url character varying(255) NOT NULL,
    descripcion character varying(150),
    principal boolean DEFAULT false NOT NULL,
    fecha_creacion timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: imagenes_productos_id_imagen_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.imagenes_productos_id_imagen_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: imagenes_productos_id_imagen_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.imagenes_productos_id_imagen_seq OWNED BY public.imagenes_productos.id_imagen;


--
-- Name: inventario; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.inventario (
    id_inventario integer NOT NULL,
    id_producto integer NOT NULL,
    stock_actual integer DEFAULT 0 NOT NULL,
    stock_minimo integer DEFAULT 5 NOT NULL,
    fecha_actualizacion timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT chk_stock_actual CHECK ((stock_actual >= 0)),
    CONSTRAINT chk_stock_minimo CHECK ((stock_minimo >= 0))
);


--
-- Name: inventario_id_inventario_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.inventario_id_inventario_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: inventario_id_inventario_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.inventario_id_inventario_seq OWNED BY public.inventario.id_inventario;


--
-- Name: movimientos_inventario; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.movimientos_inventario (
    id_movimiento integer NOT NULL,
    id_producto integer NOT NULL,
    id_usuario integer NOT NULL,
    tipo_movimiento character varying(20) NOT NULL,
    cantidad integer NOT NULL,
    observacion character varying(200),
    fecha timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT chk_cantidad_movimiento CHECK ((cantidad > 0)),
    CONSTRAINT chk_tipo_movimiento CHECK (((tipo_movimiento)::text = ANY (ARRAY[('Entrada'::character varying)::text, ('Salida'::character varying)::text, ('Ajuste'::character varying)::text])))
);


--
-- Name: movimientos_inventario_id_movimiento_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.movimientos_inventario_id_movimiento_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: movimientos_inventario_id_movimiento_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.movimientos_inventario_id_movimiento_seq OWNED BY public.movimientos_inventario.id_movimiento;


--
-- Name: productos; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.productos (
    id_producto integer NOT NULL,
    id_categoria integer NOT NULL,
    id_anaquel integer,
    codigo character varying(50) NOT NULL,
    nombre character varying(100) NOT NULL,
    descripcion character varying(200),
    precio numeric(10,2) NOT NULL,
    estado boolean DEFAULT true NOT NULL,
    fecha_creacion timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp without time zone,
    id_tienda integer NOT NULL,
    CONSTRAINT chk_precio_producto CHECK ((precio >= (0)::numeric))
);


--
-- Name: productos_id_producto_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.productos_id_producto_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: productos_id_producto_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.productos_id_producto_seq OWNED BY public.productos.id_producto;


--
-- Name: reportes_inventario; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.reportes_inventario (
    id_reporte integer NOT NULL,
    generado_por integer NOT NULL,
    tipo character varying(50) NOT NULL,
    fecha_inicio date,
    fecha_fin date,
    fecha_generacion timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    archivo_url character varying(255),
    id_tienda integer NOT NULL,
    CONSTRAINT chk_tipo_reporte CHECK (((tipo)::text = ANY (ARRAY[('Ventas'::character varying)::text, ('Inventario'::character varying)::text, ('Stock bajo'::character varying)::text, ('Productos más vendidos'::character varying)::text])))
);


--
-- Name: reportes_inventario_id_reporte_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.reportes_inventario_id_reporte_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: reportes_inventario_id_reporte_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.reportes_inventario_id_reporte_seq OWNED BY public.reportes_inventario.id_reporte;


--
-- Name: roles; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.roles (
    id_rol integer NOT NULL,
    nombre character varying(50) NOT NULL,
    descripcion character varying(150),
    estado boolean DEFAULT true NOT NULL,
    fecha_creacion timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);


--
-- Name: roles_id_rol_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.roles_id_rol_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: roles_id_rol_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.roles_id_rol_seq OWNED BY public.roles.id_rol;


--
-- Name: sesiones_usuario; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.sesiones_usuario (
    id bigint NOT NULL,
    id_usuario bigint NOT NULL,
    access_token text NOT NULL,
    refresh_token text,
    ip_address character varying(45),
    user_agent text,
    dispositivo character varying(200),
    fecha_inicio timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    fecha_expiracion timestamp without time zone NOT NULL,
    ultima_actividad timestamp without time zone,
    activo boolean DEFAULT true,
    cerrado_manualmente boolean DEFAULT false,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: sesiones_usuario_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.sesiones_usuario_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: sesiones_usuario_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.sesiones_usuario_id_seq OWNED BY public.sesiones_usuario.id;


--
-- Name: tienda_usuario; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.tienda_usuario (
    id integer NOT NULL,
    id_tienda integer NOT NULL,
    id_usuario bigint NOT NULL,
    rol_tienda character varying(30) NOT NULL,
    activo boolean DEFAULT true NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT chk_rol_tienda CHECK (((rol_tienda)::text = ANY ((ARRAY['Propietario'::character varying, 'Administrador'::character varying, 'Cajero'::character varying, 'Reposicion'::character varying])::text[])))
);


--
-- Name: tienda_usuario_id_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.tienda_usuario_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: tienda_usuario_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.tienda_usuario_id_seq OWNED BY public.tienda_usuario.id;


--
-- Name: tiendas; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.tiendas (
    id_tienda integer NOT NULL,
    nombre character varying(100) NOT NULL,
    slug character varying(100) NOT NULL,
    direccion character varying(200),
    telefono character varying(30),
    logo_url text,
    descripcion character varying(300),
    estado boolean DEFAULT true NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    updated_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


--
-- Name: tiendas_id_tienda_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.tiendas_id_tienda_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: tiendas_id_tienda_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.tiendas_id_tienda_seq OWNED BY public.tiendas.id_tienda;


--
-- Name: usuarios; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.usuarios (
    id_usuario bigint NOT NULL,
    id_rol bigint NOT NULL,
    nombre character varying(100) NOT NULL,
    apellido character varying(100) NOT NULL,
    telefono character varying(30),
    email character varying(150) NOT NULL,
    password_hash text NOT NULL,
    activo boolean DEFAULT true,
    token_reset text,
    token_reset_exp timestamp without time zone,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    updated_at timestamp without time zone,
    ultimo_login timestamp without time zone,
    avatar_url text
);


--
-- Name: usuarios_id_usuario_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.usuarios_id_usuario_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: usuarios_id_usuario_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.usuarios_id_usuario_seq OWNED BY public.usuarios.id_usuario;


--
-- Name: ventas; Type: TABLE; Schema: public; Owner: -
--

CREATE TABLE public.ventas (
    id_venta integer NOT NULL,
    id_cliente integer,
    id_trabajador integer NOT NULL,
    fecha timestamp without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    total numeric(10,2) DEFAULT 0 NOT NULL,
    metodo_pago character varying(30) DEFAULT 'Efectivo'::character varying NOT NULL,
    estado character varying(30) DEFAULT 'Registrada'::character varying NOT NULL,
    id_tienda integer NOT NULL,
    CONSTRAINT chk_estado_venta CHECK (((estado)::text = ANY (ARRAY[('Registrada'::character varying)::text, ('Anulada'::character varying)::text]))),
    CONSTRAINT chk_metodo_pago CHECK (((metodo_pago)::text = ANY (ARRAY[('Efectivo'::character varying)::text, ('Tarjeta'::character varying)::text, ('Yape'::character varying)::text, ('Plin'::character varying)::text, ('Transferencia'::character varying)::text]))),
    CONSTRAINT chk_total_venta CHECK ((total >= (0)::numeric))
);


--
-- Name: ventas_id_venta_seq; Type: SEQUENCE; Schema: public; Owner: -
--

CREATE SEQUENCE public.ventas_id_venta_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


--
-- Name: ventas_id_venta_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: -
--

ALTER SEQUENCE public.ventas_id_venta_seq OWNED BY public.ventas.id_venta;


--
-- Name: vista_dashboard_kpis; Type: VIEW; Schema: public; Owner: -
--

CREATE VIEW public.vista_dashboard_kpis AS
 SELECT id_tienda,
    COALESCE(sum(total) FILTER (WHERE (((fecha)::date = CURRENT_DATE) AND ((estado)::text = 'Registrada'::text))), (0)::numeric) AS ventas_hoy,
    COALESCE(count(*) FILTER (WHERE (((fecha)::date = CURRENT_DATE) AND ((estado)::text = 'Registrada'::text))), (0)::bigint) AS transacciones_hoy,
    COALESCE(sum(total) FILTER (WHERE ((fecha >= (CURRENT_DATE - '7 days'::interval)) AND ((estado)::text = 'Registrada'::text))), (0)::numeric) AS ventas_7dias,
    COALESCE(count(*) FILTER (WHERE ((fecha >= (CURRENT_DATE - '7 days'::interval)) AND ((estado)::text = 'Registrada'::text))), (0)::bigint) AS boletas_7dias,
    COALESCE(avg(total) FILTER (WHERE ((fecha >= (CURRENT_DATE - '7 days'::interval)) AND ((estado)::text = 'Registrada'::text))), (0)::numeric) AS ticket_promedio_7dias
   FROM public.ventas v
  GROUP BY id_tienda;


--
-- Name: vista_inventario_alertas; Type: VIEW; Schema: public; Owner: -
--

CREATE VIEW public.vista_inventario_alertas AS
 SELECT i.id_inventario,
    p.id_tienda,
    p.id_producto,
    p.codigo,
    p.nombre AS producto,
    c.nombre AS categoria,
    a.codigo AS codigo_anaquel,
    a.nombre AS anaquel,
    i.stock_actual,
    i.stock_minimo,
        CASE
            WHEN (i.stock_actual = 0) THEN 'Agotado'::text
            WHEN ((i.stock_actual)::numeric <= ((i.stock_minimo)::numeric * 0.5)) THEN 'Crítico'::text
            WHEN (i.stock_actual <= i.stock_minimo) THEN 'Stock bajo'::text
            ELSE 'Normal'::text
        END AS nivel_alerta,
    i.fecha_actualizacion
   FROM (((public.inventario i
     JOIN public.productos p ON ((i.id_producto = p.id_producto)))
     JOIN public.categorias c ON ((p.id_categoria = c.id_categoria)))
     LEFT JOIN public.anaqueles a ON ((p.id_anaquel = a.id_anaquel)))
  WHERE (p.estado = true);


--
-- Name: vista_productos_stock; Type: VIEW; Schema: public; Owner: -
--

CREATE VIEW public.vista_productos_stock AS
 SELECT p.id_producto,
    p.id_tienda,
    p.codigo,
    p.nombre,
    p.descripcion,
    p.precio,
    p.estado,
    c.nombre AS categoria,
    a.codigo AS codigo_anaquel,
    a.nombre AS anaquel,
    a.ubicacion,
    i.stock_actual,
    i.stock_minimo,
        CASE
            WHEN (i.stock_actual IS NULL) THEN 'Sin inventario'::text
            WHEN (i.stock_actual = 0) THEN 'Agotado'::text
            WHEN ((i.stock_actual)::numeric <= ((i.stock_minimo)::numeric * 0.5)) THEN 'Crítico'::text
            WHEN (i.stock_actual <= i.stock_minimo) THEN 'Stock bajo'::text
            ELSE 'Disponible'::text
        END AS estado_stock
   FROM (((public.productos p
     JOIN public.categorias c ON ((p.id_categoria = c.id_categoria)))
     LEFT JOIN public.anaqueles a ON ((p.id_anaquel = a.id_anaquel)))
     LEFT JOIN public.inventario i ON ((p.id_producto = i.id_producto)))
  WHERE (p.estado = true);


--
-- Name: vista_tienda_resumen; Type: VIEW; Schema: public; Owner: -
--

CREATE VIEW public.vista_tienda_resumen AS
 SELECT id_tienda,
    nombre,
    slug,
    direccion,
    logo_url,
    estado,
    ( SELECT count(*) AS count
           FROM public.anaqueles a
          WHERE ((a.id_tienda = t.id_tienda) AND (a.estado = true))) AS total_anaqueles,
    ( SELECT count(*) AS count
           FROM public.productos p
          WHERE ((p.id_tienda = t.id_tienda) AND (p.estado = true))) AS total_productos,
    ( SELECT count(*) AS count
           FROM public.tienda_usuario tu
          WHERE ((tu.id_tienda = t.id_tienda) AND (tu.activo = true))) AS total_usuarios
   FROM public.tiendas t;


--
-- Name: vista_tienda_usuarios; Type: VIEW; Schema: public; Owner: -
--

CREATE VIEW public.vista_tienda_usuarios AS
 SELECT tu.id,
    tu.id_tienda,
    tu.id_usuario,
    tu.rol_tienda,
    tu.activo,
    u.nombre,
    u.apellido,
    u.email,
    u.avatar_url,
    u.ultimo_login
   FROM (public.tienda_usuario tu
     JOIN public.usuarios u ON ((tu.id_usuario = u.id_usuario)));


--
-- Name: vista_ventas_detalle; Type: VIEW; Schema: public; Owner: -
--

CREATE VIEW public.vista_ventas_detalle AS
 SELECT v.id_venta,
    v.id_tienda,
    v.fecha,
    v.total,
    v.metodo_pago,
    v.estado,
    (((u.nombre)::text || ' '::text) || (COALESCE(u.apellido, ''::character varying))::text) AS trabajador,
    p.nombre AS producto,
    dv.cantidad,
    dv.precio_unitario,
    dv.subtotal
   FROM (((public.ventas v
     JOIN public.usuarios u ON ((v.id_trabajador = u.id_usuario)))
     JOIN public.detalle_ventas dv ON ((v.id_venta = dv.id_venta)))
     JOIN public.productos p ON ((dv.id_producto = p.id_producto)));


--
-- Name: alertas_stock id_alerta; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.alertas_stock ALTER COLUMN id_alerta SET DEFAULT nextval('public.alertas_stock_id_alerta_seq'::regclass);


--
-- Name: anaqueles id_anaquel; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.anaqueles ALTER COLUMN id_anaquel SET DEFAULT nextval('public.anaqueles_id_anaquel_seq'::regclass);


--
-- Name: boletas id_boleta; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.boletas ALTER COLUMN id_boleta SET DEFAULT nextval('public.boletas_id_boleta_seq'::regclass);


--
-- Name: categorias id_categoria; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.categorias ALTER COLUMN id_categoria SET DEFAULT nextval('public.categorias_id_categoria_seq'::regclass);


--
-- Name: detalle_ventas id_detalle; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.detalle_ventas ALTER COLUMN id_detalle SET DEFAULT nextval('public.detalle_ventas_id_detalle_seq'::regclass);


--
-- Name: imagenes_productos id_imagen; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.imagenes_productos ALTER COLUMN id_imagen SET DEFAULT nextval('public.imagenes_productos_id_imagen_seq'::regclass);


--
-- Name: inventario id_inventario; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.inventario ALTER COLUMN id_inventario SET DEFAULT nextval('public.inventario_id_inventario_seq'::regclass);


--
-- Name: movimientos_inventario id_movimiento; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.movimientos_inventario ALTER COLUMN id_movimiento SET DEFAULT nextval('public.movimientos_inventario_id_movimiento_seq'::regclass);


--
-- Name: productos id_producto; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.productos ALTER COLUMN id_producto SET DEFAULT nextval('public.productos_id_producto_seq'::regclass);


--
-- Name: reportes_inventario id_reporte; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.reportes_inventario ALTER COLUMN id_reporte SET DEFAULT nextval('public.reportes_inventario_id_reporte_seq'::regclass);


--
-- Name: roles id_rol; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.roles ALTER COLUMN id_rol SET DEFAULT nextval('public.roles_id_rol_seq'::regclass);


--
-- Name: sesiones_usuario id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.sesiones_usuario ALTER COLUMN id SET DEFAULT nextval('public.sesiones_usuario_id_seq'::regclass);


--
-- Name: tienda_usuario id; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.tienda_usuario ALTER COLUMN id SET DEFAULT nextval('public.tienda_usuario_id_seq'::regclass);


--
-- Name: tiendas id_tienda; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.tiendas ALTER COLUMN id_tienda SET DEFAULT nextval('public.tiendas_id_tienda_seq'::regclass);


--
-- Name: usuarios id_usuario; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.usuarios ALTER COLUMN id_usuario SET DEFAULT nextval('public.usuarios_id_usuario_seq'::regclass);


--
-- Name: ventas id_venta; Type: DEFAULT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ventas ALTER COLUMN id_venta SET DEFAULT nextval('public.ventas_id_venta_seq'::regclass);


--
-- Name: alertas_stock alertas_stock_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.alertas_stock
    ADD CONSTRAINT alertas_stock_pkey PRIMARY KEY (id_alerta);


--
-- Name: anaqueles anaqueles_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.anaqueles
    ADD CONSTRAINT anaqueles_pkey PRIMARY KEY (id_anaquel);


--
-- Name: boletas boletas_id_venta_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.boletas
    ADD CONSTRAINT boletas_id_venta_key UNIQUE (id_venta);


--
-- Name: boletas boletas_numero_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.boletas
    ADD CONSTRAINT boletas_numero_key UNIQUE (numero);


--
-- Name: boletas boletas_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.boletas
    ADD CONSTRAINT boletas_pkey PRIMARY KEY (id_boleta);


--
-- Name: categorias categorias_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.categorias
    ADD CONSTRAINT categorias_pkey PRIMARY KEY (id_categoria);


--
-- Name: detalle_ventas detalle_ventas_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.detalle_ventas
    ADD CONSTRAINT detalle_ventas_pkey PRIMARY KEY (id_detalle);


--
-- Name: imagenes_productos imagenes_productos_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.imagenes_productos
    ADD CONSTRAINT imagenes_productos_pkey PRIMARY KEY (id_imagen);


--
-- Name: inventario inventario_id_producto_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.inventario
    ADD CONSTRAINT inventario_id_producto_key UNIQUE (id_producto);


--
-- Name: inventario inventario_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.inventario
    ADD CONSTRAINT inventario_pkey PRIMARY KEY (id_inventario);


--
-- Name: movimientos_inventario movimientos_inventario_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.movimientos_inventario
    ADD CONSTRAINT movimientos_inventario_pkey PRIMARY KEY (id_movimiento);


--
-- Name: productos productos_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.productos
    ADD CONSTRAINT productos_pkey PRIMARY KEY (id_producto);


--
-- Name: reportes_inventario reportes_inventario_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.reportes_inventario
    ADD CONSTRAINT reportes_inventario_pkey PRIMARY KEY (id_reporte);


--
-- Name: roles roles_nombre_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.roles
    ADD CONSTRAINT roles_nombre_key UNIQUE (nombre);


--
-- Name: roles roles_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.roles
    ADD CONSTRAINT roles_pkey PRIMARY KEY (id_rol);


--
-- Name: sesiones_usuario sesiones_usuario_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.sesiones_usuario
    ADD CONSTRAINT sesiones_usuario_pkey PRIMARY KEY (id);


--
-- Name: tienda_usuario tienda_usuario_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.tienda_usuario
    ADD CONSTRAINT tienda_usuario_pkey PRIMARY KEY (id);


--
-- Name: tiendas tiendas_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.tiendas
    ADD CONSTRAINT tiendas_pkey PRIMARY KEY (id_tienda);


--
-- Name: tiendas tiendas_slug_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.tiendas
    ADD CONSTRAINT tiendas_slug_key UNIQUE (slug);


--
-- Name: anaqueles uq_anaqueles_codigo_tienda; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.anaqueles
    ADD CONSTRAINT uq_anaqueles_codigo_tienda UNIQUE (id_tienda, codigo);


--
-- Name: categorias uq_categorias_nombre_tienda; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.categorias
    ADD CONSTRAINT uq_categorias_nombre_tienda UNIQUE (id_tienda, nombre);


--
-- Name: productos uq_productos_codigo_tienda; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.productos
    ADD CONSTRAINT uq_productos_codigo_tienda UNIQUE (id_tienda, codigo);


--
-- Name: tienda_usuario uq_tienda_usuario; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.tienda_usuario
    ADD CONSTRAINT uq_tienda_usuario UNIQUE (id_tienda, id_usuario);


--
-- Name: usuarios usuarios_email_key; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_email_key UNIQUE (email);


--
-- Name: usuarios usuarios_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_pkey PRIMARY KEY (id_usuario);


--
-- Name: ventas ventas_pkey; Type: CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ventas
    ADD CONSTRAINT ventas_pkey PRIMARY KEY (id_venta);


--
-- Name: idx_alertas_estado; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_alertas_estado ON public.alertas_stock USING btree (estado);


--
-- Name: idx_alertas_producto; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_alertas_producto ON public.alertas_stock USING btree (id_producto);


--
-- Name: idx_anaqueles_tienda; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_anaqueles_tienda ON public.anaqueles USING btree (id_tienda);


--
-- Name: idx_categorias_tienda; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_categorias_tienda ON public.categorias USING btree (id_tienda);


--
-- Name: idx_detalle_producto; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_detalle_producto ON public.detalle_ventas USING btree (id_producto);


--
-- Name: idx_detalle_venta; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_detalle_venta ON public.detalle_ventas USING btree (id_venta);


--
-- Name: idx_inventario_producto; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_inventario_producto ON public.inventario USING btree (id_producto);


--
-- Name: idx_movimientos_fecha; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_movimientos_fecha ON public.movimientos_inventario USING btree (fecha);


--
-- Name: idx_movimientos_producto; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_movimientos_producto ON public.movimientos_inventario USING btree (id_producto);


--
-- Name: idx_movimientos_usuario; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_movimientos_usuario ON public.movimientos_inventario USING btree (id_usuario);


--
-- Name: idx_productos_anaquel; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_productos_anaquel ON public.productos USING btree (id_anaquel);


--
-- Name: idx_productos_categoria; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_productos_categoria ON public.productos USING btree (id_categoria);


--
-- Name: idx_productos_nombre; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_productos_nombre ON public.productos USING btree (nombre);


--
-- Name: idx_productos_tienda; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_productos_tienda ON public.productos USING btree (id_tienda);


--
-- Name: idx_reportes_generado_por; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_reportes_generado_por ON public.reportes_inventario USING btree (generado_por);


--
-- Name: idx_reportes_tienda; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_reportes_tienda ON public.reportes_inventario USING btree (id_tienda);


--
-- Name: idx_tiendas_estado; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_tiendas_estado ON public.tiendas USING btree (estado);


--
-- Name: idx_tu_tienda; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_tu_tienda ON public.tienda_usuario USING btree (id_tienda);


--
-- Name: idx_tu_usuario; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_tu_usuario ON public.tienda_usuario USING btree (id_usuario);


--
-- Name: idx_usuarios_email; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_usuarios_email ON public.usuarios USING btree (email);


--
-- Name: idx_usuarios_rol; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_usuarios_rol ON public.usuarios USING btree (id_rol);


--
-- Name: idx_ventas_cliente; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ventas_cliente ON public.ventas USING btree (id_cliente);


--
-- Name: idx_ventas_fecha; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ventas_fecha ON public.ventas USING btree (fecha);


--
-- Name: idx_ventas_tienda; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ventas_tienda ON public.ventas USING btree (id_tienda);


--
-- Name: idx_ventas_trabajador; Type: INDEX; Schema: public; Owner: -
--

CREATE INDEX idx_ventas_trabajador ON public.ventas USING btree (id_trabajador);


--
-- Name: anaqueles trg_anaqueles_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER trg_anaqueles_updated_at BEFORE UPDATE ON public.anaqueles FOR EACH ROW EXECUTE FUNCTION public.fn_actualizar_updated_at();


--
-- Name: categorias trg_categorias_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER trg_categorias_updated_at BEFORE UPDATE ON public.categorias FOR EACH ROW EXECUTE FUNCTION public.fn_actualizar_updated_at();


--
-- Name: productos trg_productos_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER trg_productos_updated_at BEFORE UPDATE ON public.productos FOR EACH ROW EXECUTE FUNCTION public.fn_actualizar_updated_at();


--
-- Name: tiendas trg_tiendas_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER trg_tiendas_updated_at BEFORE UPDATE ON public.tiendas FOR EACH ROW EXECUTE FUNCTION public.fn_actualizar_updated_at();


--
-- Name: usuarios trg_usuarios_updated_at; Type: TRIGGER; Schema: public; Owner: -
--

CREATE TRIGGER trg_usuarios_updated_at BEFORE UPDATE ON public.usuarios FOR EACH ROW EXECUTE FUNCTION public.fn_actualizar_updated_at();


--
-- Name: alertas_stock fk_alertas_productos; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.alertas_stock
    ADD CONSTRAINT fk_alertas_productos FOREIGN KEY (id_producto) REFERENCES public.productos(id_producto) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: anaqueles fk_anaqueles_tiendas; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.anaqueles
    ADD CONSTRAINT fk_anaqueles_tiendas FOREIGN KEY (id_tienda) REFERENCES public.tiendas(id_tienda) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: boletas fk_boletas_ventas; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.boletas
    ADD CONSTRAINT fk_boletas_ventas FOREIGN KEY (id_venta) REFERENCES public.ventas(id_venta) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: categorias fk_categorias_tiendas; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.categorias
    ADD CONSTRAINT fk_categorias_tiendas FOREIGN KEY (id_tienda) REFERENCES public.tiendas(id_tienda) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: detalle_ventas fk_detalle_ventas_productos; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.detalle_ventas
    ADD CONSTRAINT fk_detalle_ventas_productos FOREIGN KEY (id_producto) REFERENCES public.productos(id_producto) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: detalle_ventas fk_detalle_ventas_ventas; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.detalle_ventas
    ADD CONSTRAINT fk_detalle_ventas_ventas FOREIGN KEY (id_venta) REFERENCES public.ventas(id_venta) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: imagenes_productos fk_imagenes_productos; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.imagenes_productos
    ADD CONSTRAINT fk_imagenes_productos FOREIGN KEY (id_producto) REFERENCES public.productos(id_producto) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: inventario fk_inventario_productos; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.inventario
    ADD CONSTRAINT fk_inventario_productos FOREIGN KEY (id_producto) REFERENCES public.productos(id_producto) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: movimientos_inventario fk_movimientos_productos; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.movimientos_inventario
    ADD CONSTRAINT fk_movimientos_productos FOREIGN KEY (id_producto) REFERENCES public.productos(id_producto) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: movimientos_inventario fk_movimientos_usuarios; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.movimientos_inventario
    ADD CONSTRAINT fk_movimientos_usuarios FOREIGN KEY (id_usuario) REFERENCES public.usuarios(id_usuario) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: productos fk_productos_anaqueles; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.productos
    ADD CONSTRAINT fk_productos_anaqueles FOREIGN KEY (id_anaquel) REFERENCES public.anaqueles(id_anaquel) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: productos fk_productos_categorias; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.productos
    ADD CONSTRAINT fk_productos_categorias FOREIGN KEY (id_categoria) REFERENCES public.categorias(id_categoria) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: productos fk_productos_tiendas; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.productos
    ADD CONSTRAINT fk_productos_tiendas FOREIGN KEY (id_tienda) REFERENCES public.tiendas(id_tienda) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: reportes_inventario fk_reportes_tiendas; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.reportes_inventario
    ADD CONSTRAINT fk_reportes_tiendas FOREIGN KEY (id_tienda) REFERENCES public.tiendas(id_tienda) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: reportes_inventario fk_reportes_usuarios; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.reportes_inventario
    ADD CONSTRAINT fk_reportes_usuarios FOREIGN KEY (generado_por) REFERENCES public.usuarios(id_usuario) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: sesiones_usuario fk_sesiones_usuario; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.sesiones_usuario
    ADD CONSTRAINT fk_sesiones_usuario FOREIGN KEY (id_usuario) REFERENCES public.usuarios(id_usuario) ON DELETE CASCADE;


--
-- Name: tienda_usuario fk_tu_tienda; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.tienda_usuario
    ADD CONSTRAINT fk_tu_tienda FOREIGN KEY (id_tienda) REFERENCES public.tiendas(id_tienda) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: tienda_usuario fk_tu_usuario; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.tienda_usuario
    ADD CONSTRAINT fk_tu_usuario FOREIGN KEY (id_usuario) REFERENCES public.usuarios(id_usuario) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: usuarios fk_usuarios_roles; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT fk_usuarios_roles FOREIGN KEY (id_rol) REFERENCES public.roles(id_rol) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- Name: ventas fk_ventas_cliente; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ventas
    ADD CONSTRAINT fk_ventas_cliente FOREIGN KEY (id_cliente) REFERENCES public.usuarios(id_usuario) ON UPDATE CASCADE ON DELETE SET NULL;


--
-- Name: ventas fk_ventas_tiendas; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ventas
    ADD CONSTRAINT fk_ventas_tiendas FOREIGN KEY (id_tienda) REFERENCES public.tiendas(id_tienda) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: ventas fk_ventas_trabajador; Type: FK CONSTRAINT; Schema: public; Owner: -
--

ALTER TABLE ONLY public.ventas
    ADD CONSTRAINT fk_ventas_trabajador FOREIGN KEY (id_trabajador) REFERENCES public.usuarios(id_usuario) ON UPDATE CASCADE ON DELETE RESTRICT;


--
-- PostgreSQL database dump complete
--

\unrestrict Vm8X5KSTHh9gwvablqAr8HwVcsh8QClGMrVHdfHmFrQp8Hr0hWVRdJdgWobvmDA

