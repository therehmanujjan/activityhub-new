# =====================================================
# PostgreSQL Database Setup Script
# EMLL ActivityHub Pro
# =====================================================

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  EMLL ActivityHub Pro - DB Setup" -ForegroundColor Cyan
Write-Host "  PostgreSQL Edition" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Configuration
$dbName = "emll_activityhub"
$dbUser = "postgres"
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path

# Check if PostgreSQL is installed
Write-Host "[1/5] Checking PostgreSQL installation..." -ForegroundColor Yellow
$psqlPath = Get-Command psql -ErrorAction SilentlyContinue

if (-not $psqlPath) {
    Write-Host "❌ PostgreSQL not found!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install PostgreSQL from:" -ForegroundColor Yellow
    Write-Host "https://www.postgresql.org/download/windows/" -ForegroundColor Cyan
    Write-Host ""
    exit 1
}

Write-Host "✅ PostgreSQL found at: $($psqlPath.Source)" -ForegroundColor Green
Write-Host ""

# Get password
Write-Host "[2/5] Enter PostgreSQL password for user 'postgres':" -ForegroundColor Yellow
$password = Read-Host -AsSecureString
$BSTR = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($password)
$plainPassword = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($BSTR)

# Set PGPASSWORD environment variable
$env:PGPASSWORD = $plainPassword

# Drop existing database if exists
Write-Host ""
Write-Host "[3/5] Checking for existing database..." -ForegroundColor Yellow
$dbExists = psql -U $dbUser -lqt 2>$null | Select-String -Pattern $dbName -Quiet

if ($dbExists) {
    Write-Host "⚠️  Database '$dbName' already exists!" -ForegroundColor Yellow
    $response = Read-Host "Do you want to DROP and recreate it? (yes/no)"
    
    if ($response -eq "yes") {
        Write-Host "Dropping existing database..." -ForegroundColor Red
        psql -U $dbUser -c "DROP DATABASE IF EXISTS $dbName;" 2>&1 | Out-Null
        Write-Host "✅ Database dropped" -ForegroundColor Green
    } else {
        Write-Host "❌ Setup cancelled" -ForegroundColor Red
        exit 1
    }
}

# Create database
Write-Host ""
Write-Host "[4/5] Creating database '$dbName'..." -ForegroundColor Yellow
$createResult = psql -U $dbUser -c "CREATE DATABASE $dbName WITH ENCODING 'UTF8';" 2>&1

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to create database!" -ForegroundColor Red
    Write-Host $createResult
    exit 1
}

Write-Host "✅ Database created successfully" -ForegroundColor Green

# Run schema
Write-Host ""
Write-Host "[5/5] Running database schema..." -ForegroundColor Yellow
$schemaPath = Join-Path $scriptPath "schema.sql"

if (-not (Test-Path $schemaPath)) {
    Write-Host "❌ Schema file not found: $schemaPath" -ForegroundColor Red
    exit 1
}

$schemaResult = psql -U $dbUser -d $dbName -f $schemaPath 2>&1

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to run schema!" -ForegroundColor Red
    Write-Host $schemaResult
    exit 1
}

Write-Host "✅ Schema created successfully" -ForegroundColor Green

# Run seed data
Write-Host ""
Write-Host "[6/6] Loading seed data..." -ForegroundColor Yellow
$seedPath = Join-Path $scriptPath "seed.sql"

if (-not (Test-Path $seedPath)) {
    Write-Host "❌ Seed file not found: $seedPath" -ForegroundColor Red
    exit 1
}

$seedResult = psql -U $dbUser -d $dbName -f $seedPath 2>&1

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to load seed data!" -ForegroundColor Red
    Write-Host $seedResult
    exit 1
}

Write-Host "✅ Seed data loaded successfully" -ForegroundColor Green

# Verify installation
Write-Host ""
Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Verifying Installation..." -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

$verifyQuery = @"
SELECT 'Users' as table_name, COUNT(*) as count FROM users
UNION ALL
SELECT 'Projects', COUNT(*) FROM projects
UNION ALL
SELECT 'Activities', COUNT(*) FROM activities
UNION ALL
SELECT 'Events', COUNT(*) FROM events
UNION ALL
SELECT 'Boards', COUNT(*) FROM boards
UNION ALL
SELECT 'Board Columns', COUNT(*) FROM board_columns
UNION ALL
SELECT 'Board Cards', COUNT(*) FROM board_cards
UNION ALL
SELECT 'Notifications', COUNT(*) FROM notifications;
"@

psql -U $dbUser -d $dbName -c $verifyQuery

# Success message
Write-Host ""
Write-Host "========================================" -ForegroundColor Green
Write-Host "  🎉 Setup Complete!" -ForegroundColor Green
Write-Host "========================================" -ForegroundColor Green
Write-Host ""
Write-Host "Database Details:" -ForegroundColor Cyan
Write-Host "  Name: $dbName" -ForegroundColor White
Write-Host "  User: $dbUser" -ForegroundColor White
Write-Host "  Host: localhost" -ForegroundColor White
Write-Host "  Port: 5432" -ForegroundColor White
Write-Host ""
Write-Host "Connection String:" -ForegroundColor Cyan
Write-Host "  postgresql://${dbUser}:YOUR_PASSWORD@localhost:5432/$dbName" -ForegroundColor Yellow
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Cyan
Write-Host "  1. Add to .env.local: DATABASE_URL=postgresql://${dbUser}:PASSWORD@localhost:5432/$dbName" -ForegroundColor White
Write-Host "  2. Install driver: pnpm add pg" -ForegroundColor White
Write-Host "  3. Create API routes in /pages/api/" -ForegroundColor White
Write-Host "  4. Update components to use API instead of hardcoded data" -ForegroundColor White
Write-Host ""
Write-Host "Demo Login Credentials:" -ForegroundColor Cyan
Write-Host "  Admin: admin / admin123" -ForegroundColor White
Write-Host "  Client: client_mgr / client123" -ForegroundColor White
Write-Host ""

# Clear password from environment
Remove-Item Env:\PGPASSWORD -ErrorAction SilentlyContinue
