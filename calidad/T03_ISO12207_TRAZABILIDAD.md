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

## 4. Matriz de trazabilidad bidireccional (25 requisitos originales)

Fuentes: SRS 2 §§7–8, CU 2 §4, SDD 2 §10 y documento integral §5.3, tabla 4; anexo D.11 p.46 (estado histórico). Los ID del SRS prevalecen sobre la numeración discordante del SDD. Se mapea por significado y CU; los componentes corresponden a archivos de v2. Los casos PROP-N son propuestas para coordinar con Platero, no casos ejecutados. VER/VAL indica propósito de la prueba propuesta.

| Requisito | Texto resumido | Atributo ISO 25010 | Diseño / CU | Componente de código o artefacto | Prueba tipo e ID | VER/VAL | Estado histórico | Estado Unidad II |
|---|---|---|---|---|---|---|---|---|
| RF01 | Buscar por nombre/categoría | Adecuación funcional | CU01 · Portal Cliente | productosModel.listarPorTienda; productosController.listar | CP01 · sistema | VER | Aprobada | Pendiente de ejecución Unidad II |
| RF02 | Disponibilidad en tiempo real | Adecuación funcional | CU02 · Portal/Inventario | productosModel.listarPorTienda | CP02 · sistema | VER | Aprobada | Pendiente de ejecución Unidad II |
| RF03 | Precio actualizado | Adecuación funcional | CU03 · Portal/Inventario | productosModel.obtenerPorId | CP03 · sistema | VER | Aprobada | Pendiente de ejecución Unidad II |
| RF04 | Ubicación en anaqueles | Adecuación funcional | CU04 · Portal/Gestor visual | productosModel.listarPorTienda; anaquelesController.productos | CP04 · sistema | VER | Aprobada | Pendiente de ejecución Unidad II |
| RF05 | Registrar venta | Adecuación funcional | CU05 · Ventas | ventasController.registrar; ventasModel.registrarVenta | CP05 · integración/sistema | VER | Aprobada | Pendiente de ejecución Unidad II |
| RF06 | Generar boleta automáticamente | Adecuación funcional | CU07 · Ventas | ventasModel.generarBoleta; PuntoDeVentaComponent.procesarVenta | CP07 · integración/sistema | VER | Parcial | Pendiente de ejecución Unidad II |
| RF07 | Actualizar stock tras venta | Fiabilidad | CU08 · Inventario | ventasModel.descontarStock; ventasController.registrar | CP08 · integración | VER | Aprobada | Pendiente de ejecución Unidad II |
| RF08 | Generar alerta de stock crítico | Adecuación funcional | CU15 · Alertas/Inventario | inventarioModel.alertasStock | CP15 · integración/sistema | VER | Aprobada | Pendiente de ejecución Unidad II |
| RF09 | Registrar ingreso de productos | Adecuación funcional | CU12 · Inventario | inventarioController.restock; inventarioModel.restock | CP12 · integración | VER | Aprobada | Pendiente de ejecución Unidad II |
| RF10 | Actualizar ubicación de productos | Adecuación funcional | CU13 · Gestor visual | productosController.mover; productosModel.moverAnaquel; anaquelesController.guardar | CP13 · sistema | VER | Parcial | Pendiente de ejecución Unidad II |
| RF11 | Reportes de ventas e inventario | Adecuación funcional | CU14 · Reportes | dashboardController.reporteInventario/reporteVentas; ReportesComponent.generarReporte | CP14 · sistema | VER | Aprobada | Pendiente de ejecución Unidad II |
| RF12 | Historial de ventas | Adecuación funcional | CU05/CU14 · Ventas/Reportes | ventasModel.listarPorTienda; ventasController.listar | CP05/CP07/CP14 · integración/sistema | VER | Aprobada/parcial según caso; historial específico pendiente | Pendiente de ejecución Unidad II |
| RF13 | Visualizar alertas pendientes | Adecuación funcional | CU09 · Alertas | inventarioController.alertas; inventarioModel.alertasStock | CP09 · sistema | VER | Aprobada | Pendiente de ejecución Unidad II |
| RF14 | Gestionar información de productos | Adecuación funcional | CU10/CU11 · Inventario | productosController.crear/actualizar/eliminar; productosModel | CP10/CP11 · integración/sistema | VER | Aprobadas | Pendiente de ejecución Unidad II |
| RF15 | Validar productos antes de vender | Fiabilidad | CU06 · Ventas/Inventario | ventasController.registrar; ventasModel.descontarStock | CP06 · integración/sistema | VER | No validada | Pendiente de ejecución Unidad II |
| RNF01 | Productos/stock en menos de 3 s | Eficiencia de desempeño | SDD §3 · cliente/API/BD | productosModel.listarPorTienda | PROP-N01 · carga; p95 <3 s, carga acordada | VER | Sin CP específico confirmado | Pendiente de ejecución Unidad II |
| RNF02 | Acceso autenticado según rol | Seguridad | SDD §3 · autenticación y roles | authMiddleware.js; rolTienda.js; ventasRoutes.js | PROP-N02 · integración: roles y dos tiendas | VER | Sin CP específico confirmado | Pendiente de ejecución Unidad II |
| RNF03 | Interfaz intuitiva | Capacidad de interacción | SDD §3 · presentación | PuntoDeVentaComponent; páginas Angular | PROP-N03 · aceptación con usuario y tiempos acordados | VAL | Sin CP específico confirmado | Pendiente de ejecución Unidad II |
| RNF04 | Disponible en horario de atención | Fiabilidad | SDD §9 · despliegue | backend/src/server.js; app.js | PROP-N04 · monitor durante horario acordado | VER | Sin CP específico confirmado | Pendiente de ejecución Unidad II |
| RNF05 | Copias de seguridad periódicas | Fiabilidad | SDD §9 · despliegue/BD | documentacion/respaldo_bd (artefacto, no prueba de automatización) | PROP-N05 · restauración aislada y política de frecuencia | VER | Sin CP específico confirmado | Pendiente de ejecución Unidad II |
| RNF06 | Compatible con navegadores modernos | Compatibilidad | SDD §3 · cliente web | frontend/angular.json; frontend/src/app | PROP-N06 · sistema: navegadores/versiones acordados | VER | Sin CP específico confirmado | Pendiente de ejecución Unidad II |
| RNF07 | Integridad ventas e inventario | Fiabilidad | CU05/CU06/CU08 · Ventas/Inventario | ventasController.registrar; ventasModel.descontarStock | CP06/CP08 + PROP-N07 · rollback/concurrencia | VER | CP06 no validada; CP08 aprobada | Pendiente de ejecución Unidad II |
| RNF08 | Visualización PC y móvil | Capacidad de interacción | SDD §3 · presentación | frontend/src/app/pages; estilos SCSS | PROP-N08 · sistema/aceptación: viewports acordados | VER + VAL | Sin CP específico confirmado | Pendiente de ejecución Unidad II |
| RNF09 | Proteger datos mediante accesos y manejo seguro (SRS); modularidad (integral) | Seguridad / mantenibilidad (conflicto) | SDD §3 y §11 · capas y controles | authMiddleware.js; rolTienda.js; organización routes/controllers/models | PROP-N09a · integración de acceso; PROP-N09b · inspección modular | VER | Resolver discrepancia documental | Pendiente de ejecución Unidad II |
| RNF10 | Crecimiento de inventario sin afectar rendimiento | Eficiencia de desempeño / flexibilidad | SDD §3 y §11 · arquitectura por capas | productosModel.listarPorTienda; API Express | PROP-N10 · carga escalonada con dataset y umbral acordados | VER | Sin CP específico confirmado | Pendiente de ejecución Unidad II |

### Brechas documentales explícitas
- SDD 2 §10 usa RF06 para CU06, RF07 para CU07, RF08 para CU08 y otras numeraciones diferentes de SRS §§7–8. Se conserva RF06→CU07, RF07→CU08, RF15→CU06 según SRS y documento integral. No renumerar sin aprobación.
- RNF09 en SRS §8 es seguridad, mientras el documento integral tabla 3 lo presenta como mantenibilidad. Registrar ambas interpretaciones y solicitar decisión del equipo; no sustituir silenciosamente.
- Los 25 ID tienen vínculo de diseño y candidato de prueba; eso no equivale a 100% cobertura ejecutada. No se dispone de T05 definitivo ni resultados T06/T08.
- CP01–CP15 conservan estados históricos; v2 incluye verificaciones técnicas de Unidad I, no resultados nuevos de Unidad II.
- Índice inverso histórico: CP01→RF01; CP02→RF02; CP03→RF03; CP04→RF04; CP05→RF05/RF12; CP06→RF15/RNF07; CP07→RF06/RF12; CP08→RF07/RNF07; CP09→RF13; CP10/CP11→RF14; CP12→RF09; CP13→RF10; CP14→RF11/RF12; CP15→RF08. Los vínculos RNF07 son nuevos candidatos de trazabilidad, no afirmaciones históricas. PROP-N01…N10 apuntan a RNF correspondientes; N09a/N09b deben resolverse tras reconciliar el requisito.
- CP06: dato sintético stock inicial 3; cantidades 3 (aceptar y stock 0), 4 y 5 (rechazar sin ventas, detalle, boleta ni cambios de stock); reset por escenario. El registro VERSION_2_UNIDAD_I informa una prueba de concurrencia y rollback en Unidad I, pero no reemplaza la reejecución formal de CP06.

## 5. Evidencia y pendientes

Archivos consultados: backend/src/app.js, backend/src/routes/authRoutes.js, productosRoutes.js, inventarioRoutes.js, ventasRoutes.js, backend/src/middlewares/rolTienda.js, backend/src/controllers/ventasController.js, backend/src/models/ventasModel.js, frontend/src/app/core/services/ventas.service.ts y ventas.spec.ts. Referencia a commit base: https://github.com/Gersagua18/sistema-minimarket/tree/d664f1ded73920b4e71c0f5ea7fc7624ab19ad2e.

Pendientes: reconciliación de SDD/RNF09, material de clase y revisión de Platero; catálogo T05 definitivo. Matriz documental de 25/25 preparada; T03 pendiente de revisión.
