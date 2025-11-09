# =====================================================
# MySQL Database Setup Script
# EMLL ActivityHub Pro
# =====================================================

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  EMLL ActivityHub Pro - DB Setup" -ForegroundColor Cyan
Write-Host "  MySQL Edition" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Configuration
$dbName = "emll_activityhub"
$dbUser = "root"
$scriptPath = Split-Path -Parent $MyInvocation.MyCommand.Path

# Check if MySQL is installed
Write-Host "[1/5] Checking MySQL installation..." -ForegroundColor Yellow
$mysqlPath = Get-Command mysql -ErrorAction SilentlyContinue

if (-not $mysqlPath) {
    Write-Host "❌ MySQL not found!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install MySQL from:" -ForegroundColor Yellow
    Write-Host "https://dev.mysql.com/downloads/installer/" -ForegroundColor Cyan
    Write-Host ""
    exit 1
}

Write-Host "✅ MySQL found at: $($mysqlPath.Source)" -ForegroundColor Green
Write-Host ""

# Get password
Write-Host "[2/5] Enter MySQL password for user 'root':" -ForegroundColor Yellow
$password = Read-Host -AsSecureString
$BSTR = [System.Runtime.InteropServices.Marshal]::SecureStringToBSTR($password)
$plainPassword = [System.Runtime.InteropServices.Marshal]::PtrToStringAuto($BSTR)

# Drop existing database if exists
Write-Host ""
Write-Host "[3/5] Checking for existing database..." -ForegroundColor Yellow
$checkDb = "SHOW DATABASES LIKE '$dbName';"
$dbExists = mysql -u $dbUser -p"$plainPassword" -e $checkDb 2>$null | Select-String -Pattern $dbName -Quiet

if ($dbExists) {
    Write-Host "⚠️  Database '$dbName' already exists!" -ForegroundColor Yellow
    $response = Read-Host "Do you want to DROP and recreate it? (yes/no)"
    
    if ($response -eq "yes") {
        Write-Host "Dropping existing database..." -ForegroundColor Red
        mysql -u $dbUser -p"$plainPassword" -e "DROP DATABASE IF EXISTS $dbName;" 2>&1 | Out-Null
        Write-Host "✅ Database dropped" -ForegroundColor Green
    } else {
        Write-Host "❌ Setup cancelled" -ForegroundColor Red
        exit 1
    }
}

# Create database
Write-Host ""
Write-Host "[4/5] Creating database '$dbName'..." -ForegroundColor Yellow
$createDb = "CREATE DATABASE $dbName CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
$createResult = mysql -u $dbUser -p"$plainPassword" -e $createDb 2>&1

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to create database!" -ForegroundColor Red
    Write-Host $createResult
    exit 1
}

Write-Host "✅ Database created successfully" -ForegroundColor Green

# Modify schema for MySQL compatibility
Write-Host ""
Write-Host "[5/5] Preparing schema for MySQL..." -ForegroundColor Yellow
$schemaPath = Join-Path $scriptPath "schema.sql"
$mysqlSchemaPath = Join-Path $scriptPath "schema-mysql.sql"

if (-not (Test-Path $schemaPath)) {
    Write-Host "❌ Schema file not found: $schemaPath" -ForegroundColor Red
    exit 1
}

# Read and modify schema for MySQL
$schema = Get-Content $schemaPath -Raw
$schema = $schema -replace 'VARCHAR\((\d+)\) PRIMARY KEY', 'VARCHAR($1) PRIMARY KEY'
$schema = $schema -replace 'SERIAL PRIMARY KEY', 'INT AUTO_INCREMENT PRIMARY KEY'
$schema = $schema -replace 'CURRENT_TIMESTAMP', 'CURRENT_TIMESTAMP'
$schema = $schema -replace 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP', 'TIMESTAMP DEFAULT CURRENT_TIMESTAMP'
$schema = $schema -replace 'ON DELETE CASCADE', 'ON DELETE CASCADE'

Set-Content -Path $mysqlSchemaPath -Value $schema

# Run schema
Write-Host "Running database schema..." -ForegroundColor Yellow
$schemaResult = mysql -u $dbUser -p"$plainPassword" $dbName < $mysqlSchemaPath 2>&1

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to run schema!" -ForegroundColor Red
    Write-Host $schemaResult
    Remove-Item $mysqlSchemaPath -ErrorAction SilentlyContinue
    exit 1
}

Write-Host "✅ Schema created successfully" -ForegroundColor Green
Remove-Item $mysqlSchemaPath -ErrorAction SilentlyContinue

# Modify seed data for MySQL
Write-Host ""
Write-Host "[6/6] Loading seed data..." -ForegroundColor Yellow
$seedPath = Join-Path $scriptPath "seed.sql"
$mysqlSeedPath = Join-Path $scriptPath "seed-mysql.sql"

if (-not (Test-Path $seedPath)) {
    Write-Host "❌ Seed file not found: $seedPath" -ForegroundColor Red
    exit 1
}

# Read and modify seed for MySQL (handle single quotes)
$seed = Get-Content $seedPath -Raw
Set-Content -Path $mysqlSeedPath -Value $seed

# Run seed data
$seedResult = mysql -u $dbUser -p"$plainPassword" $dbName < $mysqlSeedPath 2>&1

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ Failed to load seed data!" -ForegroundColor Red
    Write-Host $seedResult
    Remove-Item $mysqlSeedPath -ErrorAction SilentlyContinue
    exit 1
}

Write-Host "✅ Seed data loaded successfully" -ForegroundColor Green
Remove-Item $mysqlSeedPath -ErrorAction SilentlyContinue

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

mysql -u $dbUser -p"$plainPassword" $dbName -e $verifyQuery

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
Write-Host "  Port: 3306" -ForegroundColor White
Write-Host ""
Write-Host "Connection String:" -ForegroundColor Cyan
Write-Host "  mysql://${dbUser}:YOUR_PASSWORD@localhost:3306/$dbName" -ForegroundColor Yellow
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Cyan
Write-Host "  1. Add to .env.local: DATABASE_URL=mysql://${dbUser}:PASSWORD@localhost:3306/$dbName" -ForegroundColor White
Write-Host "  2. Install driver: pnpm add mysql2" -ForegroundColor White
Write-Host "  3. Create API routes in /pages/api/" -ForegroundColor White
Write-Host "  4. Update components to use API instead of hardcoded data" -ForegroundColor White
Write-Host ""
Write-Host "Demo Login Credentials:" -ForegroundColor Cyan
Write-Host "  Admin: admin / admin123" -ForegroundColor White
Write-Host "  Client: client_mgr / client123" -ForegroundColor White
Write-Host ""
