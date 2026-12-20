# T04 y T07 — Control de revisión cruzada (PM)

Corte v3: [beae9a5](https://github.com/Gersagua18/sistema-minimarket/commit/beae9a5d41e71d7abb0809d23c3fcdafef8cf9c8). Revisión documental/técnica asistida; no representa firma ni aprobación personal de Mayerling.

## T04 — ISO 25010:2023
| Criterio | Resultado de auditoría |
|---|---|
| Cuatro características y al menos ocho subcaracterísticas | Plan propone adecuación funcional, seguridad, fiabilidad, mantenibilidad; matriz aprobada de Platero no localizada en las ramas revisadas. |
| Pesos = 100% | Pendiente de recibir matriz original. |
| Umbrales previos a la medición y requisitos reescritos | Pendiente; no asignar pesos retroactivamente. |
| Matriz de evaluación técnica | Pendiente de T04 y resultados. |
| Trazabilidad | T03 incluye 25 requisitos y casos v3; conflicto RNF09 pendiente de acuerdo. |

## T07 — Cambios y pruebas de confirmación
| Defecto declarado por commit | Requisito | Evidencia de cambio | Caso de confirmación | Estado |
|---|---|---|---|---|
| DEF-01 Actualización parcial de producto | RF14 | [89e9cd0](https://github.com/Gersagua18/sistema-minimarket/commit/89e9cd0ed6471fe34de64f351ee013f15808a38c), COALESCE conserva campos omitidos | PI-08 | Cambio y prueba localizados; falta evidencia inicial/final y revisión humana |
| DEF-02 Acceso usuarios entre tiendas/roles | RNF02 y RNF09 SRS | [18b977d](https://github.com/Gersagua18/sistema-minimarket/commit/18b977d9aa3ed5c704428ee027fbfe81879f175b), usuariosTiendaRoutes aplica administrar | PI-09 | Ídem |
| DEF-03 Acceso dashboard/reportes | RNF02; RF11 parcial | 18b977d, dashboardRoutes aplica administrar/miembro | PI-10 | Ídem |
| DEF-04 Acceso reposición | RNF02; RF09 parcial | 18b977d, inventarioRoutes aplica reponer/miembro | PI-11 | Ídem |

Los IDs DEF se toman de los mensajes de commit; la reproducción inicial, los logs de ejecución y la aceptación todavía deben vincularse. Tres defectos comparten un commit por bloque lógico de seguridad; no se inventan commits separados. CP06 no es DEF nuevo: v2 ya tiene descuento condicionado y rollback, y v3 contiene PI-03 A/B/C, PI-04 y PI-05. Conservar evidencia de v2 y v3 por separado.

## Hallazgos de reproducibilidad y cobertura
- El setup PowerShell usa puerto 55432 por defecto mientras Docker expone 55433; indicar explícitamente el puerto del entorno elegido y verificar rol/grants. No usar bases productivas. Reset de fixtures antes de cada suite y antes de la colección Postman, que consume stock en CP06-A.
- El ejecutor Postman informa p95 de una mezcla de 20 consultas de productos y cinco de tiendas; no aísla la concurrencia sobre productos/stock ni falla automáticamente si p95 supera 3 s (solo aserciones y errores 5xx). Medir cada escenario por separado, verificar códigos esperados y aplicar umbral acordado. La medición actual por sí sola no acredita RNF01.
- PI-08 comprueba catálogo/reactivación pero conviene comparar explícitamente precio, nombre, categoría y ubicación antes/después para comprobar la conservación de campos omitidos.
- En PU-05 la BD está simulada: verifica formato, no unicidad concurrente por sí sola.
- Revisión T04 y T07: abierta, no aprobada. Adjuntar matriz T04, reporte inicial, reporte final, evidencia de revisión y resolución.
