# T02 — Evaluación preliminar de brechas CMMI-DEV v1.3

**Mercalink | Unidad II | Fase 4 | Planning Manager: Mayerling (según guía recibida)**

Estado: borrador para revisión de Gersael. No es una evaluación oficial ni acredita un nivel de madurez. Fecha de revisión documental: 20/12/2026.

## 1. Alcance y línea base

Se inspeccionó el árbol y archivos seleccionados de la rama `unidad-1/version-2` (commit `d664f1ded73920b4e71c0f5ea7fc7624ab19ad2e`). El código activo es Angular + Express + PostgreSQL. El prototipo histórico de React en `documentacion/prototipo/` queda fuera. Se contrastó selectivamente con `main` (`64a15b53804f3ef996b147a14943db4c852ec586`), que no debe confundirse con v3. No se ejecutaron pruebas nuevas en esta auditoría; se incorporan los resultados del equipo. En una segunda revisión se inspeccionaron los documentos del RAR entregado por el equipo: SRS 2 §§7–8, CU 2 §4, SDD 2 §10, documento integral §5.3 y D.11, práctica 1, extracto CMMI, PLAN_PROYECTO_FINAL.md, PLAN_FASE_2.md, REGISTRO_PSP.md, VERSION_2_UNIDAD_I.md y VERIFICACION_T01.md. El plan confirma v1=main y v2=d664f1d. La auditoría posterior encontró v3 en beae9a5; existe código candidato, sin resultado de liberación acreditado. Las fuentes locales se citan por ruta relativa al paquete original; no se publican datos sensibles.

## 2. Metas específicas seleccionadas

Resumen operativo de metas (paráfrasis para trabajo académico; cotejar nomenclatura y prácticas exactas con el material CMMI de la docente).

| Área | SG | Meta específica (resumen) | ¿Qué significa en Mercalink? |
|---|---|---|---|
| REQM | SG 1 | Gestionar requisitos | Controlar cambios y vínculos entre SRS, código y pruebas. |
| PP | SG 1 / 2 / 3 | Estimaciones; plan del proyecto; compromiso con el plan | Estimar tamaño y esfuerzo, asignar responsables y acordar entregables. |
| PMC | SG 1 / 2 | Monitorear según el plan; gestionar acciones correctivas | Comparar avance real y planificado y documentar desviaciones. |
| PPQA | SG 1 / 2 | Evaluar objetivamente procesos y productos; proporcionar visibilidad | Revisiones cruzadas y registro de incumplimientos hasta su cierre. |
| VER | SG 1 / 2 / 3 | Preparar verificación; revisiones entre pares; verificar productos | Definir criterios, revisar cambios y ejecutar pruebas contra requisitos. |
| CM | SG 1 / 2 / 3 | Establecer líneas base; controlar cambios; mantener integridad | Identificar versiones reproducibles y preservar evidencia de cambios. |
| MA | SG 1 / 2 | Alinear medición; proporcionar resultados | Definir indicadores y recolectar resultados comparables. |

## 3. Componentes y evidencia

| Componente | Evidencia disponible y pendiente |
|---|---|
| SG (meta específica) | Ramas identificables y código organizado; evidencia parcial de CM y productos verificables. No demuestra por sí solo logro de metas. |
| SP (práctica específica) | Existencia de SRS/SDD y casos de uso en el árbol; scripts de prueba; control de versiones. Trazabilidad y ejecución pendientes de acreditar. |
| GG (meta genérica) | La guía asigna PM y revisores; falta verificar institucionalización de prácticas en registros efectivos. |
| GP (práctica genérica) | La guía prevé PSP, TSP y revisiones; hojas y registros ejecutados no disponibles en ramas examinadas. |

## 4. Matriz de brechas y acciones

| Área | Práctica candidata | Situación actual | Evidencia | Brecha | Acción |
|---|---|---|---|---|---|
| REQM | SP 1.4, trazabilidad bidireccional | SRS §§7–8 define 15 RF y 10 RNF; SDD §10 y documento integral §5.3 contienen trazabilidad con discrepancias | `documentacion/ESPECIFICACIÓN DE REQUISITOS DE SOFTWARE - SRS 2.pdf`; `backend/src/app.js` | SDD renumera RF06–RF15 respecto a SRS; RNF09 difiere entre SRS e integral; T03 ya traza 25/25 documentalmente, pendiente de revisión | Reconciliar identificadores, aprobar RNF09 y confirmar catálogo T05. |
| PP | SP 2.7, establecer plan | Plan local de Fase 2 asigna 60 h, responsables y revisores; corte inicial cero avance | calidad/01_planificacion_psp_tsp/PLAN_FASE_2.md; TSP_Unidad_II.xlsx | El plan reconstruido excede la capacidad restante declarada: 12 h frente a 60 h; sin compromisos de cierre acreditados | Consolidar cronograma, dependencias, entregables y estimados por responsable. |
| PMC | SP 1.1, monitorear parámetros | REGISTRO_PSP.md contiene tablas vacías; plan reporta AC/EV inicial cero | REGISTRO_PSP.md; PLAN_FASE_2.md, corte 20/12 | No se puede calcular desviación real | Registrar sesiones reales y aplicar seguimiento 0/100. |
| PPQA | SP 1.2 y 2.1, evaluar productos y comunicar no conformidades | Revisiones asignadas en la guía, sin evidencia de cierre accesible | Guía T02–T10 | No se verifican actas ni resolución de no conformidades | Lista de chequeo, hallazgo, responsable, evidencia, aprobación real. |
| VER | SP 1.3, criterios; SP 3.1, verificación | v2 original tiene script placeholder; v2 instrumentada (a080e45) y v3 (beae9a5) incluyen Vitest, Supertest, seis PU y doce bloques PI | `backend/package.json` (test termina con exit 1); `frontend/package.json`; `frontend/src/app/core/services/ventas.spec.ts` | VERSION_2_UNIDAD_I.md reporta 25 pruebas aprobadas en 20 archivos y comprobaciones de ventas de Unidad I; T06/T08 documentan ejecuciones y el ZIP contiene cobertura v3 y Postman corroborados | Ejecutar casos funcionales, mínimo 5 unitarias y 3 integración; guardar salida real. |
| CM | SP 1.3 y 2.2, línea base y control de cambios | Git contiene main y unidad-1/version-2 con código diferente | SHAs de sección 1; comparación de ventasController y ventasModel | V3 publicada, cinco commits posteriores a v2; falta confirmar resultado final, revisión y liberación | Acordar línea base exacta y registrar cambio, revisión y commit por defecto. |
| MA | SP 1.2 y 2.1, especificar y obtener mediciones | V3 contiene configuración de cobertura V8, ESLint y verificador Postman; los reportes académicos se localizaron en el ZIP posterior | Scripts y estructura de v2 | Se dispone de cifras T06/T08; cobertura v3 corroborada mediante JSON | Definir alcance, unidad, fuente y comando; medir antes/después bajo mismas condiciones. |

Las prácticas citadas son seleccionadas, no una evaluación exhaustiva de cada área. Ausencia en los árboles examinados no implica ausencia fuera del repositorio.

## 5. Hallazgo prioritario: CP06

En main, `ventasController.registrar` registra los detalles y llama a `ventasModel.descontarStock`; este usa `GREATEST(0, stock_actual - $1)` sin condición de stock suficiente. En v2, `descontarStock` incorpora `i.stock_actual >= $1`, tienda y producto activo, devuelve la fila actualizada y el controlador lanza ConflictError si no hay fila, con rollback de la transacción. Esta diferencia es evidencia estática; no prueba el resultado de CP06 ni permite atribuir el arreglo a v3.

Acción: coordinar con Gersael y Platero una reproducción sobre la línea base acordada y pruebas de confirmación/regresión en la versión candidata. Registrar inventario inicial/final, respuesta HTTP, registros de venta/boleta y SHA. No dar por aprobado hasta ejecutar.

## 6. Cierre

Pendientes: contrastar numeración de SP con modelo completo (el extracto de clase describe componentes pero no todas las prácticas), registrar sesiones humanas reales, revisión de Gersael y resultados Unidad II. Estado de T02: preliminar, no cerrado.

## 7. Complemento de descomposición según práctica 1

| Área | Categoría | Propósito y problema abordado | Importancia |
|---|---|---|---|
| REQM | Ingeniería | Gestionar requisitos y discrepancias; SDD e integral no siempre conservan IDs del SRS | Evita probar una función distinta de la solicitada |
| PP | Gestión de proyectos | Estimar y acordar plan; capacidad restante limitada | Permite priorizar entregables y revisiones |
| PMC | Gestión de proyectos | Vigilar desviaciones de esfuerzo y avance | Evita declarar completado trabajo sin revisión |
| PPQA | Soporte | Evaluación objetiva de proceso/producto | Permite identificar y cerrar no conformidades |
| VER | Ingeniería | Comprobar productos contra requisitos | Protege ventas, stock y permisos |
| CM | Soporte | Identificar líneas base y controlar cambios | Permite reproducir resultados en v2 y v3 |
| MA | Soporte | Alinear métricas a objetivos y recoger datos | Permite comparar sin mezclar mediciones históricas |

GG2 (institucionalizar un proceso gestionado): aplicar prácticas de gestión a las siete áreas, no inferir logro. GP pertinentes, expresadas sin numeración donde el extracto no permite cotejar: política, planificación, recursos, responsabilidades, formación, control de productos, participación de interesados, seguimiento, evaluación objetiva y revisión con dirección/equipo. Evidencias propuestas: acuerdo de alcance y roles, cronograma, registros PSP, commits y revisiones reales, control de desviaciones y actas. GG3 (proceso definido) no se reclama como logrado; requeriría definición y uso de procesos organizacionales y experiencias recogidas.

### Evidencias adicionales verificadas documentalmente
- Plan Fase 2: 60 h-persona, reparto 19/22/19; criterio 0/100. No confundir horas de ejecución de una herramienta con esfuerzo humano.
- VERSION_2_UNIDAD_I.md: seis tareas históricas y comprobaciones técnicas, incluidas transacciones simultáneas de tres unidades con stock tres y rollback de carrito de dos productos. Son antecedentes, no mediciones de Unidad II.
- VERIFICACION_T01.md: informe local de lectura de dos bases con 16 tablas y 6 vistas cada una y dos respuestas HTTP 200; revisión personal y reinicio limpio pendientes.
- Documento integral §5.3, D.11: 15 CP, 12 aprobados, 2 parciales (CP07, CP13), 1 no validado (CP06). No contar CP06 como fallo ejecutado. No se comprobó de nuevo ninguna ejecución.

Estado: matriz actualizada con evidencia documental del RAR; revisión cruzada pendiente. Los códigos SP de la tabla son candidatos a cotejar con CMMI-DEV completo; no se declara cumplimiento formal.

## 8. Actualización de evidencia del repositorio

Corte técnico: v3 `beae9a5d41e71d7abb0809d23c3fcdafef8cf9c8`. La línea base funcional v2 permanece en d664f1d; a080e45 incorpora instrumentación sin cambios de lógica de negocio según diff v2→a080e45 (entorno y pruebas). La existencia de una suite no acredita su ejecución. DEF-01 (89e9cd0) y DEF-02–04 (18b977d) tienen cambios y casos asociados; ver [revisión T07](08_cierre/REVISION_T04_T07.md). T03 ahora enlaza los IDs reales de pruebas de v3. Se mantiene la evaluación inicial y se incorpora la evidencia final en el apartado siguiente. T02 listo para revisión humana, no cerrado.

## 9. Estado tras recibir evidencias T04–T08

VER: 39/43 pruebas aprobadas en v2 y 43/43 en v3; cuatro defectos reproducidos y confirmados como cerrados en T06/T08. MA: comparativa de cobertura, complejidad y resultados consolidada en T09. CM: fixes 89e9cd0 y 18b977d asociados a DEF-01–04. REQM: 25 requisitos vinculados; T04 reescribe siete grupos de requisitos; persiste discrepancia RNF09 con SRS. PP/PMC/PPQA: registro PSP vacío y aceptación del equipo aún por acreditar; no declarar madurez. Evidencias y límites de comprobación en [consolidación](08_cierre/EVIDENCIAS_ZIP.md).