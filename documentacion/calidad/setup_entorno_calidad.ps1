param(
    [string]$PgHost = "127.0.0.1",
    [int]$PgPort = 55432,
    [string]$PgUser = "postgres",
    [string]$AppUser = "mercalink_app",
    [string[]]$Databases = @("minimarket_calidad_base", "minimarket_calidad_test"),
    [string]$PsqlPath = "C:\Program Files\PostgreSQL\18\bin\psql.exe",
    [string]$PasswordFile = ""
)

$ErrorActionPreference = "Stop"

if (-not (Test-Path $PsqlPath)) {
    throw "No se encontro psql.exe en: $PsqlPath"
}

if (-not $env:PGPASSWORD) {
    if ($PasswordFile -and (Test-Path $PasswordFile)) {
        $env:PGPASSWORD = (Get-Content $PasswordFile -Raw).Trim()
    } else {
        throw "Define PGPASSWORD en el entorno o pasa -PasswordFile antes de ejecutar este script."
    }
}

$repoRoot = Resolve-Path (Join-Path $PSScriptRoot "..\..")
$esquema = Join-Path $repoRoot "documentacion\calidad\schema_multitienda_sin_datos.sql"
$semilla = Join-Path $repoRoot "documentacion\calidad\seed_dos_tiendas.sql"

if (-not (Test-Path $esquema)) {
    throw "No se encontro el esquema limpio en: $esquema"
}
if (-not (Test-Path $semilla)) {
    throw "No se encontro la semilla sintetica en: $semilla"
}

foreach ($db in $Databases) {
    if ($db -notlike "minimarket_calidad_*") {
        throw "Bloqueado por seguridad: solo se permite reiniciar bases con prefijo 'minimarket_calidad_'. Recibido: $db"
    }

    Write-Output "=== Preparando base de laboratorio (esquema limpio + semilla sintetica): $db ==="
    & $PsqlPath -h $PgHost -p $PgPort -U $PgUser -d postgres -v ON_ERROR_STOP=1 -c "DROP DATABASE IF EXISTS $db;"
    & $PsqlPath -h $PgHost -p $PgPort -U $PgUser -d postgres -v ON_ERROR_STOP=1 -c "CREATE DATABASE $db ENCODING 'UTF8';"

    & $PsqlPath -X -h $PgHost -p $PgPort -U $PgUser -d $db -v ON_ERROR_STOP=1 -f $esquema | Out-Null
    & $PsqlPath -X -h $PgHost -p $PgPort -U $PgUser -d $db -v ON_ERROR_STOP=1 -f $semilla | Out-Null

    $grantSql = "GRANT ALL PRIVILEGES ON DATABASE $db TO $AppUser; GRANT ALL PRIVILEGES ON SCHEMA public TO $AppUser; GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO $AppUser; GRANT ALL PRIVILEGES ON ALL SEQUENCES IN SCHEMA public TO $AppUser;"
    & $PsqlPath -h $PgHost -p $PgPort -U $PgUser -d $db -v ON_ERROR_STOP=1 -c $grantSql | Out-Null

    & $PsqlPath -h $PgHost -p $PgPort -U $PgUser -d $db -c "SELECT (SELECT count(*) FROM information_schema.tables WHERE table_schema='public' AND table_type='BASE TABLE') AS tablas, (SELECT count(*) FROM information_schema.views WHERE table_schema='public') AS vistas, (SELECT count(*) FROM tiendas) AS tiendas, (SELECT count(*) FROM usuarios) AS usuarios, (SELECT count(*) FROM productos) AS productos, (SELECT count(*) FROM inventario) AS inventario;"
}

Write-Output "Entorno de laboratorio preparado correctamente."
