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
**10.1–10.3:** cuatro características propuestas (adecuación funcional, seguridad, fiabilidad, mantenibilidad); ocho subcaracterísticas y pesos/umbrales requieren matriz T04 revisada. RNF01 plantea consultas productos/stock en menos de 3 s; el protocolo debe separar endpoints y definir condiciones. RNF02 se vincula a roles y tiendas; RNF09 requiere resolver discrepancia. La matriz técnica no se puntúa sin evidencia. Véase [revisión T04](REVISION_T04_T07.md).

## 11. Estrategia y ejecución de pruebas
**11.1:** Vitest unitario con mocks, integración ascendente API + BD mediante Supertest, sistema/aceptación según catálogo acordado. **11.2:** seis PU-01…06. **11.3:** once IDs PI-01…11, doce bloques por separación PI-03, con 3 escenarios CP06-A/B/C. Resultados esperados están en aserciones; resultado obtenido y estado N/D hasta ejecutar. **11.4:** matriz bidireccional en T03. Pruebas históricas no son resultados nuevos. CP06/RF15/RNF07: stock 3, venta 3 debe aceptar y agotar, 4/5 deben rechazar con HTTP 409 sin cambios. PI-04 y PI-05 comprueban atomicidad y concurrencia. V2 ya incluye protección; no atribuirla a v3. DEF-01…04 se documentan por cambios de v3, sujetos a reproducción/confirmación.

## 12. Automatización y análisis estático
V3 incluye Vitest, Supertest, cobertura V8, ESLint y 13 solicitudes Postman. Comandos y limitaciones en T09 y revisión T07. No hay ejecución de GitHub Actions push localizada para el commit v3; no se han recibido reportes locales de Unidad II. No afirmar cobertura ≥80% ni cero errores. El criterio del ejemplo docente requiere verificación, no se da por alcanzado.

## 13. Métricas de software
**13.1–13.5:** [T09](T09_COMPARATIVA_METRICAS.md) define plan de medición, defectos, cobertura, complejidad y mantenibilidad; valores N/D hasta recibir logs equivalentes. El prototipo React se excluye.

## 14. Conclusiones
Se comprobaron documentalmente siete áreas de proceso, 25 requisitos y mínimos de diseño de pruebas. V3 contiene cuatro DEF declarados y automatización; sin evidencia de resultados no se acredita mejora cuantitativa. CP06 debe presentarse con evidencia inicial y final, diferenciando Unidad I. Decisión provisional: no liberar como versión validada hasta cumplir criterios y revisión humana.

## 15. Recomendaciones
Reconciliar SRS/SDD y RNF09; ejecutar ambos cortes con fixtures equivalentes; ajustar medición RNF01; verificar campos omitidos en PI-08; registrar tiempos y revisiones reales; conservar anexos reproducibles y realizar aceptación de usuario representativo.

## 16. Bibliografía (referencias base; verificar metadatos APA 7)
- Software Engineering Institute. (2010). *CMMI for Development, Version 1.3*.
- ISO/IEC/IEEE. (2017). *Systems and software engineering — Software life cycle processes* (ISO/IEC/IEEE 12207:2017).
- ISO/IEC. (2023). *Systems and software engineering — Systems and software Quality Requirements and Evaluation (SQuaRE) — Product quality model* (ISO/IEC 25010:2023).
- Universidad Nacional de Moquegua. (2026). *Proyecto final de Calidad de Software, Unidad II* [Lineamiento de curso].
- Equipo Mercalink. (2026). *SRS 2, SDD 2, CU 2 y documento integral* [Documentación interna].

## 17. Anexos
A [T02](../T02_MATRIZ_BRECHAS_CMMI.md); B [T03](../T03_ISO12207_TRAZABILIDAD.md); C [revisión T04/T07](REVISION_T04_T07.md); D [suite PU](https://github.com/Gersagua18/sistema-minimarket/blob/beae9a5d41e71d7abb0809d23c3fcdafef8cf9c8/backend/tests/unit/ventas_auth.unit.test.js); E [suite PI](https://github.com/Gersagua18/sistema-minimarket/blob/beae9a5d41e71d7abb0809d23c3fcdafef8cf9c8/backend/tests/integration/api_calidad.integration.test.js); F [Postman](https://github.com/Gersagua18/sistema-minimarket/blob/beae9a5d41e71d7abb0809d23c3fcdafef8cf9c8/postman/UNAM-Calidad-Minimarket.postman_collection.json); G [T09](T09_COMPARATIVA_METRICAS.md); H cuaderno TSP/PSP, T04/T05 definitivo, logs T06/T08 y aceptación (pendientes de anexar desde paquete del equipo).
