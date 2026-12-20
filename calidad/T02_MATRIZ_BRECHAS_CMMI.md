# T02 — Evaluación preliminar de brechas CMMI-DEV v1.3

**Mercalink | Unidad II | Fase 4 | Planning Manager: Mayerling (según guía recibida)**

Estado: borrador para revisión de Gersael. No es una evaluación oficial ni acredita un nivel de madurez. Fecha de revisión documental: 20/12/2026.

## 1. Alcance y línea base

Se inspeccionó el árbol y archivos seleccionados de la rama `unidad-1/version-2` (commit `d664f1ded73920b4e71c0f5ea7fc7624ab19ad2e`). El código activo es Angular + Express + PostgreSQL. El prototipo histórico de React en `documentacion/prototipo/` queda fuera. Se contrastó selectivamente con `main` (`64a15b53804f3ef996b147a14943db4c852ec586`), que no debe confundirse con v3. No se ejecutaron pruebas. Los documentos PDF del repositorio fueron localizados por nombre, pero su contenido no pudo inspeccionarse en esta sesión.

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
| REQM | SP 1.4, trazabilidad bidireccional | SRS, SDD y CU localizados por nombre; código organizado por módulos | `documentacion/ESPECIFICACIÓN DE REQUISITOS DE SOFTWARE - SRS 2.pdf`; `backend/src/app.js` | Vínculos de los 25 requisitos no comprobados | Obtener SRS/SDD/CU y completar T03 con IDs originales. |
| PP | SP 2.7, establecer plan | Guía externa asigna tareas y estimaciones; no se encontró plan TSP en los árboles examinados | Guía Mayerling, secciones 1–2 | Plan y compromisos efectivos no verificables | Consolidar cronograma, dependencias, entregables y estimados por responsable. |
| PMC | SP 1.1, monitorear parámetros | No se localizaron registros PSP/TSP de avance | Árbol de v2 y main; guía, sección 3 | No se puede calcular desviación real | Registrar sesiones reales y aplicar seguimiento 0/100. |
| PPQA | SP 1.2 y 2.1, evaluar productos y comunicar no conformidades | Revisiones asignadas en la guía, sin evidencia de cierre accesible | Guía T02–T10 | No se verifican actas ni resolución de no conformidades | Lista de chequeo, hallazgo, responsable, evidencia, aprobación real. |
| VER | SP 1.3, criterios; SP 3.1, verificación | Backend sin runner funcional configurado; frontend tiene Vitest y prueba de creación de Ventas | `backend/package.json` (test termina con exit 1); `frontend/package.json`; `frontend/src/app/core/services/ventas.spec.ts` | No hay resultados de verificación ni cobertura comprobados | Ejecutar casos funcionales, mínimo 5 unitarias y 3 integración; guardar salida real. |
| CM | SP 1.3 y 2.2, línea base y control de cambios | Git contiene main y unidad-1/version-2 con código diferente | SHAs de sección 1; comparación de ventasController y ventasModel | Etiquetado de v3 y relación cambio-defecto aún sin confirmar | Acordar línea base exacta y registrar cambio, revisión y commit por defecto. |
| MA | SP 1.2 y 2.1, especificar y obtener mediciones | Sin reporte de métricas localizado en árboles revisados | Scripts y estructura de v2 | No hay cifras comparables verificadas | Definir alcance, unidad, fuente y comando; medir antes/después bajo mismas condiciones. |

Las prácticas citadas son seleccionadas, no una evaluación exhaustiva de cada área. Ausencia en los árboles examinados no implica ausencia fuera del repositorio.

## 5. Hallazgo prioritario: CP06

En main, `ventasController.registrar` registra los detalles y llama a `ventasModel.descontarStock`; este usa `GREATEST(0, stock_actual - $1)` sin condición de stock suficiente. En v2, `descontarStock` incorpora `i.stock_actual >= $1`, tienda y producto activo, devuelve la fila actualizada y el controlador lanza ConflictError si no hay fila, con rollback de la transacción. Esta diferencia es evidencia estática; no prueba el resultado de CP06 ni permite atribuir el arreglo a v3.

Acción: coordinar con Gersael y Platero una reproducción sobre la línea base acordada y pruebas de confirmación/regresión en la versión candidata. Registrar inventario inicial/final, respuesta HTTP, registros de venta/boleta y SHA. No dar por aprobado hasta ejecutar.

## 6. Cierre

Pendientes: material CMMI de clase, plan general y estado del proyecto, registros PSP/TSP, confirmación de línea base, revisión de Gersael. Estado de T02: preliminar, no cerrado.
