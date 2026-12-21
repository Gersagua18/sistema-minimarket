# Mercalink — Sistema Multitienda de Gestión de Minimarket

Aplicación web full-stack para la gestión operativa de minimarkets en arquitectura **multitienda** (catálogo, inventario por anaquel, ventas/boletas, alertas de stock, dashboard y control de acceso por rol y tienda).

Desarrollado y evaluado en el curso **Calidad de Software — Unidad II** (Universidad Nacional de Moquegua, Escuela Profesional de Ingeniería de Sistemas e Informática).

---

## Equipo (Sección A · Equipo 7)

| Integrante | Código | Rol TSP |
| :--- | :---: | :--- |
| **Gersael Mathias Rojas Quijano** | `2023204046` | Team Leader (TL) y Development & Support (DS) |
| **Mayerling Dayana Pancca Ccalla** | `2023204061` | Planning Manager (PM) |
| **Josue Brayan Platero Sardon** | `2019204035` | Quality Manager (QM) |

---

## Arquitectura y estructura del repositorio

```text
sistema-minimarket/
├── backend/                     # API REST en Node.js + Express + PostgreSQL (pg) + Vitest + ESLint
│   ├── src/                     # Controladores, modelos, middlewares, rutas y utilidades
│   ├── tests/                   # Suite automatizada: unit/ y integration/ (34 pruebas Vitest + Supertest)
│   ├── .env.example             # Plantilla de variables de entorno (sin secretos)
│   ├── eslint.config.mjs        # Análisis estático y control de complejidad ciclomática (McCabe ≤ 10)
│   └── vitest.config.mjs        # Configuración de pruebas y cobertura v8
├── frontend/                    # SPA en Angular 22 + Vitest (25 pruebas unitarias y cobertura v8)
├── postman/                     # Colección API, entorno de laboratorio y resultados V4
│   ├── UNAM-Calidad-Minimarket.postman_collection.json
│   ├── UNAM-Calidad-Minimarket.postman_environment.json
│   ├── run_collection_check.cjs
│   └── evidencia_v4/            # Reporte CLI, HTML, JSON y capturas PNG de Postman V4 (13/13 · 23/23)
├── documentacion/
│   └── calidad/
│       ├── schema_multitienda_sin_datos.sql   # Esquema limpio PostgreSQL 18 (16 tablas, 6 vistas, sin PII)
│       ├── seed_dos_tiendas.sql               # Semilla sintética de 2 tiendas y 6 cuentas de laboratorio
│       ├── setup_entorno_calidad.ps1          # Script reproducible de instalación desde cero
│       ├── TSP_Unidad_II.xlsx                 # Cuaderno TSP consolidado (6 hojas)
│       └── evidencia_v4/                      # Capturas de cobertura backend y frontend V4
└── docker-compose.test.yml      # Entorno de soporte en contenedores para pruebas
```

---

## Historial de ramas y versiones

| Rama / Tag | Versión | Propósito |
| :--- | :---: | :--- |
| `main` | **V1** | Versión base inicial preservada intacta |
| `unidad-1/version-2` | **V2** | Línea base de Unidad I sobre la cual se midieron defectos iniciales |
| `unidad-2/version-3` (`v3.0`) | **V3** | Instrumentación de pruebas (Vitest/Supertest/Postman/ESLint) y cierre de `DEF-01` a `DEF-04` |
| `unidad-2/mejora-final-v4` (`v4.0`) | **V4** | Ampliación a `59/59` pruebas, cierre de `DEF-05` (IDOR), refactorización McCabe ≤ 10, esquema limpio sin PII y `80,00 %` en ISO/IEC 25010:2023 |

---

## Instalación reproducible desde cero (sin datos personales)

### Requisitos previos
- **Node.js** `20+` y **npm**
- **PostgreSQL 18** (`psql` disponible; por defecto el script apunta a `127.0.0.1:55432`, configurable con `-PgPort 5432`)
- *(Opcional)* **Postman CLI** (`1.102.0+`) y **Docker Desktop**

### 1. Preparar las bases de datos limpias (`minimarket_calidad_base` y `minimarket_calidad_test`)

El script `setup_entorno_calidad.ps1` crea ambas bases desde cero usando únicamente **`schema_multitienda_sin_datos.sql`** y **`seed_dos_tiendas.sql`** (sin depender de respaldos antiguos ni datos reales):

```powershell
$env:PGPASSWORD = "TU_PASSWORD_POSTGRES"
powershell -ExecutionPolicy Bypass -File "documentacion\calidad\setup_entorno_calidad.ps1" -PgPort 55432
```

Resultado esperado: **16 tablas, 6 vistas, 2 tiendas (`minimarket-central` y `minimarket-norte`), 6 usuarios sintéticos, 7 productos y 7 registros de inventario**.

### 2. Configurar variables de entorno del backend

```powershell
Copy-Item backend\.env.example backend\.env
```

Editar `backend/.env` con las credenciales locales de PostgreSQL (`DB_NAME=minimarket_calidad_base`, `PORT=3000`).

### 3. Instalar dependencias y arrancar el sistema

```powershell
# Backend (http://localhost:3000)
Set-Location backend
npm.cmd ci
npm.cmd start

# En otra terminal · Frontend (http://localhost:4200)
Set-Location frontend
npm.cmd ci
npm.cmd start
```

### Cuentas sintéticas de laboratorio

Contraseña única de laboratorio (solo para pruebas locales): **`Calidad2026!`**

| Tienda | Correo | Rol |
| :--- | :--- | :--- |
| `minimarket-central` (Tienda 1) | `propietario.t1@lab.mercalink.test` | Propietario |
| `minimarket-central` (Tienda 1) | `admin.t1@lab.mercalink.test` | Administrador |
| `minimarket-central` (Tienda 1) | `cajero.t1@lab.mercalink.test` | Cajero |
| `minimarket-central` (Tienda 1) | `reposicion.t1@lab.mercalink.test` | Reposición |
| `minimarket-norte` (Tienda 2) | `admin.t2@lab.mercalink.test` | Administrador |
| `minimarket-norte` (Tienda 2) | `cajero.t2@lab.mercalink.test` | Cajero |

---

## Ejecución de pruebas y verificación de calidad

```powershell
# 1. Backend: pruebas unitarias e integración (34/34) + cobertura v8
Set-Location backend
$env:DB_NAME = "minimarket_calidad_test"
npm.cmd test
npm.cmd run test:coverage

# 2. Análisis estático y complejidad ciclomática (0 errores, 0 warnings, 0 funciones McCabe > 10)
npm.cmd run lint

# 3. Frontend: pruebas unitarias (25/25) + cobertura v8
Set-Location ..\frontend
npx.cmd ng test --watch=false --coverage

# 4. Pruebas funcionales y de seguridad API con Postman CLI (13/13 requests · 23/23 aserciones)
Set-Location ..
postman.cmd collection run postman/UNAM-Calidad-Minimarket.postman_collection.json `
  -e postman/UNAM-Calidad-Minimarket.postman_environment.json `
  --env-var "base_url=http://127.0.0.1:3000"
```

---

## Resumen de resultados verificados (V4)

| Indicador | V2 (Línea base) | V3 (`v3.0`) | V4 (`v4.0`) |
| :--- | :---: | :---: | :---: |
| Pruebas automatizadas (Backend + Frontend) | `14 / 18` backend | `43 / 43` | **`59 / 59` (100 %)** |
| Pruebas API Postman CLI | — | `13/13` (`23/23`) | **`13/13` (`23/23` · 100 %)** |
| Cobertura Backend (v8 statements) | `54,48 %` | `55,02 %` | **`76,83 %`** (`5/5` críticos ≥ 80 %) |
| Cobertura Frontend (v8 statements) | No medida | No medida | **`46,11 %`** (`auth.guard` 100 %) |
| ESLint (`backend/src`) | 4 warnings / 5 McCabe > 10 | 4 warnings / 5 McCabe > 10 | **`0` errores · `0` warnings · `0` McCabe > 10** |
| Defectos abiertos (`DEF-01..05`) | 5 | 1 (`DEF-05`) | **`0` abiertos (`5/5` cerrados)** |
| Índice ISO/IEC 25010:2023 (rúbrica revisada) | `59,00 %` (`2,95/5`) | `77,00 %` (`3,85/5`) | **`80,00 %` (`4,00/5`)** |

---

## Evidencias incluidas en el repositorio

- **Resultados y capturas de Postman V4:**
  - [postman/evidencia_v4/postman_cli_v4.txt](postman/evidencia_v4/postman_cli_v4.txt)
  - [postman/evidencia_v4/reporte_postman_v4.html](postman/evidencia_v4/reporte_postman_v4.html)
  - [postman/evidencia_v4/reporte_postman_v4.json](postman/evidencia_v4/reporte_postman_v4.json)
  - [postman/evidencia_v4/01_postman_v4_resumen.png](postman/evidencia_v4/01_postman_v4_resumen.png)
  - [postman/evidencia_v4/02_postman_v4_peticiones.png](postman/evidencia_v4/02_postman_v4_peticiones.png)
- **Capturas de cobertura v8 (Backend y Frontend):**
  - [documentacion/calidad/evidencia_v4/03_cobertura_backend_v4.png](documentacion/calidad/evidencia_v4/03_cobertura_backend_v4.png)
  - [documentacion/calidad/evidencia_v4/04_cobertura_frontend_v4.png](documentacion/calidad/evidencia_v4/04_cobertura_frontend_v4.png)
- **Evidencia de defectos (`DEF-01` a `DEF-05`, antes y después):**
  - [documentacion/calidad/evidencia_v4/defectos/](documentacion/calidad/evidencia_v4/defectos/) (`01_DEF01_ANTES_V2.png` a `10_DEF05_DESPUES_V4.png`)
- **Evidencia comparativa de suites (V2, V3 y V4):**
  - [documentacion/calidad/evidencia_v4/suites/](documentacion/calidad/evidencia_v4/suites/) (`11_SUITE_ORIGINAL_V2.png` a `14_SUITE_AMPLIADA_V4.png`)
- **Evidencia funcional del sistema (V4):**
  - [documentacion/calidad/evidencia_v4/sistema/15_V4_VENTA_BOLETA.png](documentacion/calidad/evidencia_v4/sistema/15_V4_VENTA_BOLETA.png)
  - [documentacion/calidad/evidencia_v4/sistema/16_V4_ANAQUELES.png](documentacion/calidad/evidencia_v4/sistema/16_V4_ANAQUELES.png)
- **Cuaderno TSP consolidado:**
  - [documentacion/calidad/TSP_Unidad_II.xlsx](documentacion/calidad/TSP_Unidad_II.xlsx)
