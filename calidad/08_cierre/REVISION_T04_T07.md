# T04 y T07 — Revisión documental cruzada (PM)

Fuente: matriz T04, catálogo T05, T06, registro DEF y T08 del ZIP; [evidencias](EVIDENCIAS_ZIP.md). Evaluación asistida; no sustituye aprobación personal.

## T04: control de criterios
| Criterio | Resultado |
|---|---|
| 4 características | Conforme: adecuación funcional, seguridad, fiabilidad, mantenibilidad |
| 8 subcaracterísticas | Conforme: dos por característica |
| Pesos 100% | Conforme: 30 + 30 + 25 + 15 |
| Umbrales fijados antes de medir | Declarado en T04 (20/12); no se cuenta con historial independiente de fecha |
| Requisitos verificables | 7 grupos; RNF09 discrepante con SRS |
| Cálculo índice | Recalculado: 3,025/5=60,50%; 4,350/5=87,00%; +26,50 pp |

| Característica | Peso | V2 (1–5) | V3 (1–5) |
|---|---:|---:|---:|
| Adecuación funcional | 30% | 3,50 | 4,50 |
| Seguridad | 30% | 2,00 | 4,50 |
| Fiabilidad | 25% | 4,00 | 4,50 |
| Mantenibilidad | 15% | 2,50 | 3,50 |
| Total | 100% | 3,025 | 4,350 |

Observaciones: tolerancia a fallos pasa de 4 a 5 aunque PI-04/05 ya aprobaban en v2; justificar mejora diferencial o recalificar con QM. Capacidad de prueba compara v2 sin instrumentar y v3 instrumentada, aunque v2 medida ya tenía suite; precisar criterio. Si se mantuviera tolerancia a fallos en 4, índice v3=4,225 (84,50%); no sustituir unilateralmente nota oficial. En cobertura, ventasController queda 77,04% sentencias y 76,66% líneas (dato T06; T08 reporta 77,04% sentencias), por debajo de 80% de módulos críticos; no afirmar conformidad completa. No se dispone de cobertura frontend. RNF05 verifica restauración, no frecuencia de copias.

## T07: confirmación de defectos
| Defecto | Caso | V2 esperado/obtenido | Cambio | V3 reportado | Severidad |
|---|---|---|---|---|---|
| DEF-01 | PI-08 / RF14 | 200 / 500 | 89e9cd0, COALESCE | 200, reactivación aprobada | Media |
| DEF-02 | PI-09 / RNF02 | 403 / 200 | 18b977d, administrar | 403 | Crítica |
| DEF-03 | PI-10 / RNF02 | 403 / 200 | 18b977d, administrar/miembro | 403 | Alta |
| DEF-04 | PI-11 / RNF02/RNF07 | 403 / 200 | 18b977d, reponer/miembro | 403 | Crítica |

T06/T08 y catálogo informan 4/4 corregidos y confirmados; no hay defectos críticos/altos abiertos de los cuatro identificados. CP06 histórico no es defecto nuevo: v2 ya tenía protección y v2/v3 pasan 3/4/5 y concurrencia. Evidencia Postman corroborada en ZIP (23/23 aserciones). PI-08 aún merece comprobación explícita de campos omitidos; el código y la prueba demuestran reactivación, no comparación de todos los campos. El p95 agregado cumple el protocolo reportado, pero mezcla escenarios y el verificador no falla por exceder 3 s. No afirmar disponibilidad ni seguridad integral. Puerto 55432 local frente a 55433 Docker: configuraciones diferentes; documentar cuál se usa, no error por sí mismo.

Conclusión de revisión documental: T04 y T07 tienen entregables y evidencia suficiente para consolidar resultados reportados, con observaciones no bloqueantes para el informe académico y condiciones pendientes para liberación. Revisión/aceptación humana por Mayerling, Gersael y Platero pendiente de registrar.