# T03 — Mapa preliminar ISO/IEC/IEEE 12207:2017 y trazabilidad

Mercalink · Fase 4 · Planning Manager (Mayerling según guía). Revisión pendiente de Platero.

Base: unidad-1/version-2, commit d664f1ded73920b4e71c0f5ea7fc7624ab19ad2e. Inspección estática de archivos seleccionados. No se ejecutaron pruebas. Se usa 12207:2017 conforme a la guía del equipo.

## 1. Clasificación de procesos

| N.° | Situación en el proyecto | Grupo de procesos | Proceso específico |
|---|---|---|---|
| 1 | Asignación de tareas T02–T10 en la guía | Gestión técnica | Planificación del proyecto |
| 2 | Seguimiento PSP/TSP previsto en la guía | Gestión técnica | Evaluación y control del proyecto |
| 3 | Ramas Git main y unidad-1/version-2 | Gestión técnica | Gestión de configuración |
| 4 | Comparación antes/después prevista en T09 | Gestión técnica | Medición |
| 5 | SRS y casos de uso localizados en documentacion/ | Técnico | Definición de requisitos del sistema/software |
| 6 | SDD 1 y SDD 2 localizados por nombre | Técnico | Definición de arquitectura y diseño |
| 7 | Controladores, modelos y rutas Express | Técnico | Implementación |
| 8 | Servicio Angular VentasService consume API de ventas | Técnico | Integración |
| 9 | ventas.spec.ts contiene prueba de creación del servicio | Técnico | Verificación |
| 10 | Validación con usuarios propuesta | Técnico | Validación |
| 11 | Corrección de defectos y control de cambios previstos en T07 | Técnico | Mantenimiento |
| 12 | Revisiones cruzadas asignadas en guía | Gestión técnica | Aseguramiento de la calidad |

Los procesos previstos no se consideran ejecutados. La clasificación es operativa y deberá contrastarse con la práctica 3 de clase.

## 2. Actividades de calidad por proceso técnico

| Proceso técnico | Actividad de calidad propuesta | Responsable propuesto | Evidencia o entregable | Atributo ISO 25010 que protege |
|---|---|---|---|---|
| Definición de requisitos | Inspeccionar SRS y criterios verificables | PM + QA | Matriz de 25 requisitos con brechas | Adecuación funcional |
| Diseño de arquitectura | Revisar separación Angular/API/BD y aislamiento entre tiendas | Desarrollo + QA | Lista de chequeo de SDD y rutas | Mantenibilidad, seguridad |
| Implementación | Revisar validación de cantidades y descuentos atómicos | Desarrollo + revisor | Diff y revisión de ventasController/ventasModel | Adecuación funcional, fiabilidad |
| Integración | Probar API de venta con BD de prueba y rollback | QA + desarrollo | Resultados de integración y estado BD | Fiabilidad |
| Verificación | Pruebas unitarias y de integración con criterios definidos | QA | Reporte de ejecución y cobertura | Adecuación funcional, mantenibilidad |
| Validación | Demostrar venta, búsqueda e inventario a usuario representativo | Equipo + usuario | Acta con criterios y observaciones reales | Adecuación funcional, capacidad de interacción |
| Mantenimiento | Asociar defectos y cambios, ejecutar regresión | Desarrollo + PM | Registro de defectos y evidencia por commit | Fiabilidad, mantenibilidad |

## 3. Actividades estáticas y dinámicas

| N.° | Actividad | Estática / dinámica | Verificación / validación / QA | Estado |
|---|---|---|---|---|
| 1 | Inspección de requisitos SRS | Estática | Verificación | Pendiente |
| 2 | Inspección de ventasController y ventasModel | Estática | Verificación | Realizada parcialmente |
| 3 | Revisión cruzada de matriz T02 | Estática | QA | Pendiente |
| 4 | Ejecutar prueba unitaria de cantidades inválidas | Dinámica | Verificación | Propuesta |
| 5 | Ejecutar CP06 contra API y BD | Dinámica | Verificación | Propuesta |
| 6 | Demostración de flujo de caja al usuario | Dinámica | Validación | Propuesta |
| 7 | Auditar registros PSP/TSP y cierre | Estática | QA | Pendiente |

## 4. Matriz de trazabilidad preliminar por funcionalidad

No se ha podido leer el contenido binario del SRS/SDD/CU mediante el conector. No se asignan IDs RF/RNF supuestos. Los identificadores P son provisionales para inventario de componentes, no sustituyen los 15 RF y 10 RNF del SRS. Los casos propuestos no son IDs oficiales de Platero.

| Referencia provisional | Atributo ISO 25010 | Elemento de diseño candidato | Componente de código observado | Prueba (tipo e ID provisional) | VER/VAL |
|---|---|---|---|---|---|
| P01 Registro global | Adecuación funcional | API autenticación | backend/src/routes/authRoutes.js, POST /register | Integración PROP-01: registro | VER |
| P02 Inicio de sesión | Seguridad | API autenticación | authRoutes.js, POST /login | Integración PROP-02: credenciales válidas e inválidas | VER |
| P03 Login tienda | Seguridad | API autenticación | authRoutes.js, POST /tienda/login | Integración PROP-03: acceso por tienda | VER |
| P04 Cierre sesión | Seguridad | API autenticación | authRoutes.js, POST /logout | Integración PROP-04: token tras cierre | VER |
| P05 Consulta productos | Adecuación funcional | API productos | productosRoutes.js, GET / y /:id | Integración PROP-05: listado y detalle | VER |
| P06 Gestión productos | Adecuación funcional | API productos | productosRoutes.js, POST /, PUT /:id, DELETE /:id | Integración PROP-06: CRUD autorizado | VER |
| P07 Mover producto | Adecuación funcional | API productos | productosRoutes.js, PUT /:id/mover | Integración PROP-07: cambio de ubicación | VER |
| P08 Reposición | Adecuación funcional | API inventario | inventarioRoutes.js, PUT /productos/:idProducto/restock | Integración PROP-08: actualización stock | VER |
| P09 Alertas | Adecuación funcional | API inventario | inventarioRoutes.js, GET /alertas | Integración PROP-09: stock bajo | VER |
| P10 Registrar venta | Adecuación funcional | Angular / API / BD | VentasService.registrarVenta, ventasController.registrar, ventasModel | Integración PROP-10: venta válida | VER |
| P11 Stock insuficiente | Fiabilidad | Transacción de venta | ventasModel.descontarStock, ventasController.registrar | CP06 según guía: venta superior al stock; ejecución pendiente | VER |
| P12 Listado ventas | Adecuación funcional | API ventas | VentasService.listarVentas, ventasController.listar | Integración PROP-12: ventas de tienda | VER |
| P13 Detalle venta | Seguridad | API ventas | ventasModel.obtenerDetalle(idVenta,idTienda) | Integración PROP-13: detalle ajeno no visible | VER |
| P14 Ventas del día | Adecuación funcional | API ventas | ventasController.ventasHoy | Integración PROP-14: filtro por fecha | VER |
| P15 Roles de venta | Seguridad | Middleware autorización | rolTienda.js, vender; ventasRoutes.js | Integración PROP-15: rol no autorizado | VER |
| P16 Modularidad | Mantenibilidad | Separación rutas/controladores/modelos | backend/src/app.js y módulos ventas | Estática PROP-16: inspección de dependencias | VER |
| P17 Consistencia transaccional | Fiabilidad | PostgreSQL transaccional | ventasController.registrar (BEGIN/COMMIT/ROLLBACK) | Integración PROP-17: fallo intermedio | VER |
| P18 Flujo de caja | Capacidad de interacción | Interfaz Angular | frontend/src/app/pages/administrador/punto-de-venta/ | Validación PROP-18: tarea completa de usuario | VAL |

Todos los elementos de diseño son candidatos inferidos del código, no referencias comprobadas al SDD. Todas las pruebas propuestas están sin ejecutar. Para cerrar la trazabilidad bidireccional: importar los 25 IDs y textos reales; asociar sección SDD, ruta y símbolo exactos; vincular IDs oficiales de prueba; comprobar cobertura requisito→prueba y prueba→requisito, y registrar brechas explícitas.

## 5. Evidencia y pendientes

Archivos consultados: backend/src/app.js, backend/src/routes/authRoutes.js, productosRoutes.js, inventarioRoutes.js, ventasRoutes.js, backend/src/middlewares/rolTienda.js, backend/src/controllers/ventasController.js, backend/src/models/ventasModel.js, frontend/src/app/core/services/ventas.service.ts y ventas.spec.ts. Referencia a commit base: https://github.com/Gersagua18/sistema-minimarket/tree/d664f1ded73920b4e71c0f5ea7fc7624ab19ad2e.

Pendientes: SRS/SDD/CU legibles, material ISO de la docente, matriz T04 y catálogo T05, revisión de Platero. T03 no cerrado.
