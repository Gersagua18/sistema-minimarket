# Evaluación y mejora del proceso de desarrollo de software de Mercalink

Universidad Nacional de Moquegua · Facultad de Ingeniería y Arquitectura · Ingeniería de Sistemas e Informática · Calidad de Software · Unidad II · Diciembre 2026. Docente: Ing. Estrella Velásquez Zuñiga. Equipo: Gersael, Mayerling y Platero (completar nombres oficiales). Borrador integrador de los 17 apartados. Formato final APA 7 pendiente de consolidación y revisión.

## 1. Introducción
Mercalink integra consulta de productos, ventas, control de inventario y ubicación en anaqueles. El proyecto evalúa tanto proceso como producto mediante CMMI-DEV, PSP/TSP, ISO 12207 e ISO 25010, utilizando evidencia reproducible de Git y pruebas.

## 2. Descripción del problema
**2.1 Contexto:** minimarkets con operaciones de caja, reposición y administración, con varias tiendas. **2.2 Problemática:** evidencia incompleta de requisitos y pruebas históricas, riesgos de consistencia y autorización; v2 incorpora ventas atómicas y v3 cambios de permisos y edición parcial. **2.3 Justificación:** errores de stock y acceso afectan la operación y la confianza. **2.4 Alcance:** Angular, Express y PostgreSQL; módulos activos, sin React histórico ni facturación electrónica/pagos externos.

## 3. Objetivos
**3.1 General:** evaluar y mejorar el proceso y calidad del software con métricas comparables. **3.2 Específicos:** identificar brechas, aplicar PSP/TSP, trazar requisitos, diseñar y verificar pruebas, medir defectos/cobertura/complejidad/mantenibilidad y fundamentar la liberación.

## 4. Análisis del proceso de software
**4.1 Proceso actual documentado:** línea base → planificación → entorno → criterios → medición v2 → corrección → confirmación/regresión → comparación/entrega. Diagrama textual a convertir en figura APA final. **4.2 Problemas:** discrepancias SRS/SDD, RNF09, falta de evidencia de ejecución y revisión. Distinguir flujo planificado de actividades comprobadas.

## 5. Evaluación y mejora mediante CMMI-DEV
**5.1–5.5:** siete áreas REQM, PP, PMC, PPQA, VER, CM y MA; metas, prácticas, situación actual, evidencia, brecha y acción en [T02](../T02_MATRIZ_BRECHAS_CMMI.md). Sin declaración de madurez ni certificación.

## 6. Aplicación de PSP
**6.1–6.4:** planificación individual y estimaciones previas, registro fecha/inicio/fin/interrupción/tamaño/tiempo neto y varianza. No se dispone de sesiones humanas actualizadas; conservar los registros originales y no inventarlos.

## 7. Gestión de equipo con TSP
**7.1–7.4:** liderazgo Gersael, planificación Mayerling, calidad Platero. Cronograma T01–T10 y revisiones cruzadas en plan de Fase 2 (paquete académico externo). Presupuesto 60 h-persona, reparto 19/22/19. Seguimiento 0/100, control de calidad mediante criterios de cierre, revisión de pares y evidencias. Capacidad y corte inicial no equivalen al avance actual; TSP debe reflejar registros reales.

## 8. Calidad en entornos modernos
**8.1 Definition of Done:** requisito asociado; código/documento completo; prueba pertinente; evidencia, revisión cruzada y cierre de hallazgos. **8.2 Configuración:** main=v1, unidad-1/version-2=v2, a080e45=v2 instrumentada y unidad-2/version-3=v3 candidata beae9a5. Git y commits por bloque permiten reconstrucción.

## 9. Procesos del ciclo de vida y actividades de calidad
**9.1–9.3:** [T03](../T03_ISO12207_TRAZABILIDAD.md) incluye clasificación, siete procesos técnicos, estática/dinámica, V&V y QA, con 25 requisitos trazados. Se corrige la errata 12007 del lineamiento conforme a la guía del equipo.

## 10. Evaluación de calidad del producto ISO/IEC 25010:2023
**10.1:** cuatro características y ocho subcaracterísticas, adecuación funcional 30%, seguridad 30%, fiabilidad 25%, mantenibilidad 15%. **10.2:** T04 define siete grupos verificables RF05/07/15, RF06, RNF01/02/05/07/09. RNF09 requiere reconciliación SRS. **10.3:** T04 reporta 3,025/5 (60,50%) v2 y 4,350/5 (87,00%) v3, +26,50 pp; índice recalculado. Véase [revisión T04](REVISION_T04_T07.md) para observaciones sobre calificación y cobertura.

## 11. Estrategia y ejecución de pruebas
**11.1:** Vitest, Supertest, Postman, análisis estático y aceptación. **11.2:** PU-01–06 backend y PU-07/08 frontend según catálogo T05; 6/6 backend y 25/25 frontend en ambas versiones. **11.3:** 11 IDs PI, 12 bloques. V2 8/12, v3 12/12; PI-08/09/10/11 fallaron v2 y pasaron v3 tras fixes. Total 39/43→43/43. **11.4:** T03 con 25 requisitos y casos originales. CP06 histórico: v1 permitía riesgo de sobreventa, v2 introdujo descuento condicionado y rollback; v2 y v3 confirman cantidades 3 (201, stock 0), 4 y 5 (409, stock 3, sin cambios en tablas), concurrencia una 201 y una 409. El caso histórico queda verificado según T06/T08, no como defecto nuevo de Unidad II. Aceptación externa y evidencia visual CP13 pendientes.

## 12. Automatización y análisis estático
Vitest 5.1.2 backend, Angular/Vitest frontend, Supertest, cobertura V8 y ESLint. Postman CLI 13 peticiones y 23/23 aserciones, duración 1615 ms, promedio 38,15 ms, exit code 0 reportado y JSON corroborado. ESLint 0 errores y 9 advertencias; SonarQube no desplegado. No se ejecutaron pruebas nuevas en esta auditoría. Fuentes [EVIDENCIAS_ZIP](EVIDENCIAS_ZIP.md).

## 13. Métricas de software
**13.1–13.5:** [T09](T09_COMPARATIVA_METRICAS.md) contiene plan, resultados y comparativa. 4 defectos confirmados v2, 4 cerrados v3. Cobertura global sentencias 56,12→53,95%, ramas 31,13→32,05%, funciones 36,93→30,63%, líneas 57,88→55,61%. Cinco funciones McCabe >10 y 9 advertencias en ambas versiones. RNF01 v3 p95 agregado 88,18 ms; falta medición por escenario y v2. Cobertura frontend no disponible. Se excluye prototipo React.

## 14. Conclusiones
La suite pasó de 39/43 a 43/43 y los cuatro defectos identificados se confirmaron cerrados según T06/T08. Índice académico ISO reportado 60,50→87,00%. La cobertura global no alcanza 80% y persiste deuda técnica. CP06 histórico ya estaba corregido en v2, y se demuestra mediante pruebas repetidas. Se recomienda presentar v3 como candidata con verificación de laboratorio y liberación condicionada a completar umbral de módulos críticos, aceptación, revisión de seguridad y registro de aprobaciones; no declarar liberación productiva incondicional.

## 15. Recomendaciones
Reconciliar SRS/SDD y RNF09; ejecutar ambos cortes con fixtures equivalentes; ajustar medición RNF01; verificar campos omitidos en PI-08; registrar tiempos y revisiones reales; conservar anexos reproducibles y realizar aceptación de usuario representativo.

## 16. Bibliografía (referencias base; verificar metadatos APA 7)
- Software Engineering Institute. (2010). *CMMI for Development, Version 1.3*.
- ISO/IEC/IEEE. (2017). *Systems and software engineering — Software life cycle processes* (ISO/IEC/IEEE 12207:2017).
- ISO/IEC. (2023). *Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — Product quality model* (ISO/IEC 25010:2023).
- Universidad Nacional de Moquegua. (2026). *Proyecto final de Calidad de Software, Unidad II* [Lineamiento de curso].
- Equipo Mercalink. (2026). *SRS 2, SDD 2, CU 2 y documento integral* [Documentación interna].

## 17. Anexos
A [T02](../T02_MATRIZ_BRECHAS_CMMI.md); B [T03](../T03_ISO12207_TRAZABILIDAD.md); C [revisión T04/T07](REVISION_T04_T07.md); D [suite PU](https://github.com/Gersagua18/sistema-minimarket/blob/beae9a5d41e71d7abb0809d23c3fcdafef8cf9c8/backend/tests/unit/ventas_auth.unit.test.js); E [suite PI](https://github.com/Gersagua18/sistema-minimarket/blob/beae9a5d41e71d7abb0809d23c3fcdafef8cf9c8/backend/tests/integration/api_calidad.integration.test.js); F [Postman](https://github.com/Gersagua18/sistema-minimarket/blob/beae9a5d41e71d7abb0809d23c3fcdafef8cf9c8/postman/UNAM-Calidad-Minimarket.postman_collection.json); G [T09](T09_COMPARATIVA_METRICAS.md); H cuaderno TSP/PSP, T04/T05, T06/T08 y reportes Postman/cobertura recibidos en el ZIP; [índice de evidencias](EVIDENCIAS_ZIP.md). Pendiente anexar originales en entrega académica, aceptación y registros PSP reales.
