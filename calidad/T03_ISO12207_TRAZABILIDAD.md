# T03 — Mapa preliminar ISO/IEC/IEEE 12207:2017 y trazabilidad

Mercalink · Fase 4 · Planning Manager (Mayerling según guía). Revisión pendiente de Platero.

Base: unidad-1/version-2, commit d664f1ded73920b4e71c0f5ea7fc7624ab19ad2e. Inspección estática de archivos seleccionados. No se ejecutaron pruebas nuevas en esta auditoría; se incorporan los resultados reportados por el equipo. Se usa 12207:2017 conforme a la guía del equipo.

## 1. Clasificación de procesos

| N.° | Situación en el proyecto | Grupo de procesos | Proceso específico |
|---|---|---|---|
| 1 | Asignación de tareas T02–T10 en la guía | Gestión técnica | Planificación del proyecto |
| 2 | Seguimiento PSP/TSP previsto en la guía | Gestión técnica | Evaluación y control del proyecto |
| 3 | Ramas Git main, unidad-1/version-2 y unidad-2/version-3 | Gestión técnica | Gestión de configuración |
| 4 | Comparación antes/después prevista en T09 | Gestión técnica | Medición |
| 5 | SRS y casos de uso localizados en documentacion/ | Técnico | Definición de requisitos del sistema/software |
| 6 | SDD 2 consultado desde el paquete original | Técnico | Definición de arquitectura y diseño |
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
| 1 | Inspección de requisitos SRS | Estática | Verificación | Realizada documentalmente |
| 2 | Inspección de ventasController y ventasModel | Estática | Verificación | Realizada parcialmente |
| 3 | Revisión cruzada de matriz T02 | Estática | QA | Pendiente |
| 4 | Ejecutar prueba unitaria de cantidades inválidas | Dinámica | Verificación | PU-02 implementada; resultado reportado: aprobado |
| 5 | Ejecutar CP06 contra API y BD | Dinámica | Verificación | PI-03 implementada; resultado pendiente |
| 6 | Demostración de flujo de caja al usuario | Dinámica | Validación | Propuesta |
| 7 | Auditar registros PSP/TSP y cierre | Estática | QA | Pendiente |

## 4. Matriz de trazabilidad bidireccional (25 requisitos originales)

Fuentes: SRS 2 §§7–8, CU 2 §4, SDD 2 §10 y documento integral §5.3, tabla 4; anexo D.11 p.46 (estado histórico). Los ID del SRS prevalecen sobre la numeración discordante del SDD. Se mapea por significado y CU; los componentes corresponden a archivos de v2. Los casos PROP-N son propuestas adicionales; los resultados reales se indican en la columna Unidad II según T05/T06/T08. VER/VAL indica propósito de la prueba propuesta.

| Requisito | Texto resumido | Atributo ISO 25010 | Diseño / CU | Componente de código o artefacto | Prueba tipo e ID | VER/VAL | Estado histórico | Estado Unidad II | Prueba implementada en v3 (alcance) |
|---|---|---|---|---|---|---|---|---|
| RF01 | Buscar por nombre/categoría | Adecuación funcional | CU01 · Portal Cliente | productosModel.listarPorTienda; productosController.listar | CP01 · sistema | VER | Aprobada | PI-08 aprobado (v3; catálogo de inactivos, no búsqueda completa) | Postman 06 (catálogo parcial) |
| RF02 | Disponibilidad en tiempo real | Adecuación funcional | CU02 · Portal/Inventario | productosModel.listarPorTienda | CP02 · sistema | VER | Aprobada | Postman 06 aprobado (catálogo/stock parcial) | Postman 06 (catálogo parcial) |
| RF03 | Precio actualizado | Adecuación funcional | CU03 · Portal/Inventario | productosModel.obtenerPorId | CP03 · sistema | VER | Aprobada | PU-03 aprobado (precio BD, parcial) | PU-03 (precio BD; parcial) |
| RF04 | Ubicación en anaqueles | Adecuación funcional | CU04 · Portal/Gestor visual | productosModel.listarPorTienda; anaquelesController.productos | CP04 · sistema | VER | Aprobada | Sin resultado nuevo específico | Sin prueba específica nueva |
| RF05 | Registrar venta | Adecuación funcional | CU05 · Ventas | ventasController.registrar; ventasModel.registrarVenta | CP05 · integración/sistema | VER | Aprobada | PU-03 y PI-02/03 aprobados | PU-01/02/03; PI-02/03 |
| RF06 | Generar boleta automáticamente | Adecuación funcional | CU07 · Ventas | ventasModel.generarBoleta; PuntoDeVentaComponent.procesarVenta | CP07 · integración/sistema | VER | Parcial | PU-05 y PI-02 aprobados; UI CP07 pendiente | PU-05; PI-02/03/05 |
| RF07 | Actualizar stock tras venta | Fiabilidad | CU08 · Inventario | ventasModel.descontarStock; ventasController.registrar | CP08 · integración | VER | Aprobada | PI-02/03 aprobados | PU-04; PI-02/03/04/05 |
| RF08 | Generar alerta de stock crítico | Adecuación funcional | CU15 · Alertas/Inventario | inventarioModel.alertasStock | CP15 · integración/sistema | VER | Aprobada | Sin resultado nuevo específico | Sin prueba específica nueva |
| RF09 | Registrar ingreso de productos | Adecuación funcional | CU12 · Inventario | inventarioController.restock; inventarioModel.restock | CP12 · integración | VER | Aprobada | PI-11 aprobado v3 (permiso; reposición válida pendiente) | PI-11 (permiso; no reposición válida) |
| RF10 | Actualizar ubicación de productos | Adecuación funcional | CU13 · Gestor visual | productosController.mover; productosModel.moverAnaquel; anaquelesController.guardar | CP13 · sistema | VER | Parcial | CP13 evidencia visual pendiente | Sin prueba específica nueva |
| RF11 | Reportes de ventas e inventario | Adecuación funcional | CU14 · Reportes | dashboardController.reporteInventario/reporteVentas; ReportesComponent.generarReporte | CP14 · sistema | VER | Aprobada | PI-10 aprobado v3 (permiso; contenido pendiente) | PI-10 (permiso; no contenido de reporte) |
| RF12 | Historial de ventas | Adecuación funcional | CU05/CU14 · Ventas/Reportes | ventasModel.listarPorTienda; ventasController.listar | CP05/CP07/CP14 · integración/sistema | VER | Aprobada/parcial según caso; historial específico pendiente | PI-07 aprobado (aislamiento; historial específico pendiente) | PI-07 (aislamiento; no historial válido) |
| RF13 | Visualizar alertas pendientes | Adecuación funcional | CU09 · Alertas | inventarioController.alertas; inventarioModel.alertasStock | CP09 · sistema | VER | Aprobada | Sin resultado nuevo específico | Sin prueba específica nueva |
| RF14 | Gestionar información de productos | Adecuación funcional | CU10/CU11 · Inventario | productosController.crear/actualizar/eliminar; productosModel | CP10/CP11 · integración/sistema | VER | Aprobadas | PI-08 falló v2, aprobado v3; PI-06/07 aprobados | PI-06/07/08 |
| RF15 | Validar productos antes de vender | Fiabilidad | CU06 · Ventas/Inventario | ventasController.registrar; ventasModel.descontarStock | CP06 · integración/sistema | VER | No validada | PU-01/02/04, PI-03 aprobados en v2 y v3 | PU-01/02/04; PI-03/04/05 |
| RNF01 | Productos/stock en menos de 3 s | Eficiencia de desempeño | SDD §3 · cliente/API/BD | productosModel.listarPorTienda | PROP-N01 · carga; p95 <3 s, carga acordada | VER | Sin CP específico confirmado | p95 agregado 88,18 ms v3; por endpoint no desglosado | Postman verificador (parcial: mezcla endpoints) |
| RNF02 | Acceso autenticado según rol | Seguridad | SDD §3 · autenticación y roles | authMiddleware.js; rolTienda.js; ventasRoutes.js | PROP-N02 · integración: roles y dos tiendas | VER | Sin CP específico confirmado | PU-06/07/08, PI-01/06/07/09/10/11; PI-09/10/11 fallan v2, pasan v3 | PU-06; PI-01/06/07/09/10/11 |
| RNF03 | Interfaz intuitiva | Capacidad de interacción | SDD §3 · presentación | PuntoDeVentaComponent; páginas Angular | PROP-N03 · aceptación con usuario y tiempos acordados | VAL | Sin CP específico confirmado | Aceptación externa pendiente | Sin aceptación nueva |
| RNF04 | Disponible en horario de atención | Fiabilidad | SDD §9 · despliegue | backend/src/server.js; app.js | PROP-N04 · monitor durante horario acordado | VER | Sin CP específico confirmado | No medida disponibilidad horaria | Sin prueba de disponibilidad horaria |
| RNF05 | Copias de seguridad periódicas | Fiabilidad | SDD §9 · despliegue/BD | documentacion/respaldo_bd (artefacto, no prueba de automatización) | PROP-N05 · restauración aislada y política de frecuencia | VER | Sin CP específico confirmado | Restauración 16 tablas/6 vistas reportada; periodicidad pendiente | Sin restauración periódica acreditada |
| RNF06 | Compatible con navegadores modernos | Compatibilidad | SDD §3 · cliente web | frontend/angular.json; frontend/src/app | PROP-N06 · sistema: navegadores/versiones acordados | VER | Sin CP específico confirmado | No medida compatibilidad multinavegador | Sin prueba multinavegador |
| RNF07 | Integridad ventas e inventario | Fiabilidad | CU05/CU06/CU08 · Ventas/Inventario | ventasController.registrar; ventasModel.descontarStock | CP06/CP08 + PROP-N07 · rollback/concurrencia | VER | CP06 no validada; CP08 aprobada | PU-01/02/03/04, PI-03/04/05 aprobados; PI-11 aprobado v3 | PU-04; PI-02/03/04/05 |
| RNF08 | Visualización PC y móvil | Capacidad de interacción | SDD §3 · presentación | frontend/src/app/pages; estilos SCSS | PROP-N08 · sistema/aceptación: viewports acordados | VER + VAL | Sin CP específico confirmado | Sin resultado responsive nuevo | Sin prueba responsive nueva |
| RNF09 | Proteger datos mediante accesos y manejo seguro (SRS); modularidad (integral) | Seguridad / mantenibilidad (conflicto) | SDD §3 y §11 · capas y controles | authMiddleware.js; rolTienda.js; organización routes/controllers/models | PROP-N09a · integración de acceso; PROP-N09b · inspección modular | VER | Resolver discrepancia documental | Controles seguridad aprobados v3 según SRS; T04 mantiene interpretación modularidad con ESLint 0 errores/9 avisos | PU-06; PI-06/07/09/10/11 (seguridad); inspección modular pendiente |
| RNF10 | Crecimiento de inventario sin afectar rendimiento | Eficiencia de desempeño / flexibilidad | SDD §3 y §11 · arquitectura por capas | productosModel.listarPorTienda; API Express | PROP-N10 · carga escalonada con dataset y umbral acordados | VER | Sin CP específico confirmado | Sin resultado de escalabilidad | Sin prueba de escalabilidad |

### Brechas documentales explícitas
- SDD 2 §10 usa RF06 para CU06, RF07 para CU07, RF08 para CU08 y otras numeraciones diferentes de SRS §§7–8. Se conserva RF06→CU07, RF07→CU08, RF15→CU06 según SRS y documento integral. No renumerar sin aprobación.
- RNF09 en SRS §8 es seguridad, mientras el documento integral tabla 3 lo presenta como mantenibilidad. Registrar ambas interpretaciones y solicitar decisión del equipo; no sustituir silenciosamente.
- Los 25 ID tienen vínculo de diseño y candidato de prueba; eso no equivale a 100% cobertura ejecutada. Se dispone de casos automatizados en v3; y ahora se recibió catálogo T05 completo y resultados T06/T08 en el ZIP.
- CP01–CP15 conservan estados históricos; v2 incluye verificaciones técnicas de Unidad I, no resultados nuevos de Unidad II.
- Índice inverso histórico: CP01→RF01; CP02→RF02; CP03→RF03; CP04→RF04; CP05→RF05/RF12; CP06→RF15/RNF07; CP07→RF06/RF12; CP08→RF07/RNF07; CP09→RF13; CP10/CP11→RF14; CP12→RF09; CP13→RF10; CP14→RF11/RF12; CP15→RF08. Los vínculos RNF07 son nuevos candidatos de trazabilidad, no afirmaciones históricas. PROP-N01…N10 apuntan a RNF correspondientes; N09a/N09b deben resolverse tras reconciliar el requisito.
- CP06: dato sintético stock inicial 3; cantidades 3 (aceptar y stock 0), 4 y 5 (rechazar sin ventas, detalle, boleta ni cambios de stock); reset por escenario. El registro VERSION_2_UNIDAD_I informa una prueba de concurrencia y rollback en Unidad I, pero no reemplaza la reejecución formal de CP06.

## 5. Evidencia y pendientes

Archivos consultados: backend/src/app.js, backend/src/routes/authRoutes.js, productosRoutes.js, inventarioRoutes.js, ventasRoutes.js, backend/src/middlewares/rolTienda.js, backend/src/controllers/ventasController.js, backend/src/models/ventasModel.js, frontend/src/app/core/services/ventas.service.ts y ventas.spec.ts. Referencia a commit base: https://github.com/Gersagua18/sistema-minimarket/tree/d664f1ded73920b4e71c0f5ea7fc7624ab19ad2e.

Pendientes: reconciliación de SDD/RNF09, revisión de Platero, cotejo de nomenclatura con práctica 3 y reconciliación de vínculos con catálogo T05. Matriz documental de 25/25 preparada; T03 pendiente de revisión.

## 6. Índice inverso de casos implementados en v3

Fuentes: [unitarias](https://github.com/Gersagua18/sistema-minimarket/blob/beae9a5d41e71d7abb0809d23c3fcdafef8cf9c8/backend/tests/unit/ventas_auth.unit.test.js), [integración](https://github.com/Gersagua18/sistema-minimarket/blob/beae9a5d41e71d7abb0809d23c3fcdafef8cf9c8/backend/tests/integration/api_calidad.integration.test.js) y [Postman](https://github.com/Gersagua18/sistema-minimarket/blob/beae9a5d41e71d7abb0809d23c3fcdafef8cf9c8/postman/UNAM-Calidad-Minimarket.postman_collection.json). No se duplican los ID de PI-03: los dos bloques corresponden a sus tres escenarios A/B/C.

| Caso | Requisitos vinculados | Alcance |
|---|---|---|
| PU-01, PU-02 | RF05, RF15 | Carrito y cantidades inválidas |
| PU-03 | RF03, RF05 | Cálculo con precio BD |
| PU-04 | RF07, RF15, RNF07 | Stock duplicado y rollback |
| PU-05 | RF06 | Formato de boleta |
| PU-06 | RNF02, RNF09 (SRS) | Token ausente o inválido |
| PI-01 | RNF02 | Login válido e inválido |
| PI-02 | RF05, RF06, RF07, RNF07 | Venta de dos productos |
| PI-03 A/B/C | RF05, RF06, RF07, RF15, RNF07 | Límites 3/4/5 |
| PI-04, PI-05 | RF07, RF15, RNF07 | Atomicidad y concurrencia |
| PI-06 | RF14, RNF02, RNF09 (SRS) | Roles de producto/anaquel |
| PI-07 | RF12 (parcial), RF14, RNF02, RNF09 (SRS) | Acceso entre tiendas |
| PI-08 | RF14 | Reactivación de producto |
| PI-09 | RNF02, RNF09 (SRS) | Usuarios |
| PI-10 | RF11 (parcial), RNF02, RNF09 (SRS) | Dashboard/reportes |
| PI-11 | RF09 (parcial), RNF02, RNF09 (SRS) | Permiso reposición |

Vinculación documental 25/25; no equivale a cobertura funcional o de código. Los vínculos parciales no sustituyen CP históricos completos. Revisión de Platero pendiente.

## 7. Actualización con catálogo T05 y mediciones

PU-07 (auth-guard.spec.ts) y PU-08 (role-guard.spec.ts) se enlazan a RNF02 conforme a T05. El catálogo informa 4/4 y 2/2 respectivamente; forman parte de 25 pruebas frontend, no se suman de nuevo. PI-08 también se vincula a RF01 (filtrado parcial). PI-11 se vincula a RNF07 (integridad stock), además de RNF02. Los resultados de PI-08–11 fueron fallidos en v2 y aprobados en v3; CP06 A/B/C ya pasaba v2, confirmado v3. Los CP históricos sin reejecución específica no se marcan como aprobados nuevamente. La matriz T04 usa RNF09 como mantenibilidad; conservar discrepancia con SRS y solicitar resolución. Fuente [EVIDENCIAS_ZIP](08_cierre/EVIDENCIAS_ZIP.md).