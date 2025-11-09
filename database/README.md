# EMLL ActivityHub Pro - Database Setup Guide

## Overview
This application currently uses **HARDCODED DATA** stored in React state and localStorage. This folder contains ready-to-run SQL scripts to migrate to a proper database.

**✨ Now Optimized for Neon DB (Serverless PostgreSQL)!**

## What's Included

### 📁 Files
- **`schema.sql`** - Complete database schema optimized for Neon DB (TIMESTAMPTZ, indexes)
- **`seed.sql`** - All hardcoded data from the application (80+ activities, events, users, projects, boards)
- **`setup-neon.md`** - **⭐ START HERE for Neon DB setup** (Recommended)
- **`setup-postgres.ps1`** - PowerShell script for local PostgreSQL setup
- **`setup-mysql.ps1`** - PowerShell script for MySQL setup
- **`neon-db.js`** - Serverless-optimized database connection for Neon
- **`api-examples.js`** - Complete API route implementations

## Database Statistics
- **Users**: 7 demo accounts
- **Activities**: 80+ business activities
- **Events**: 80+ calendar events
- **Projects**: 4 active projects
- **Boards**: 4 kanban boards with 17 total cards
- **Notifications**: 1 welcome notification

## Quick Setup Options

### ⭐ Option 1: Neon DB - Serverless PostgreSQL (RECOMMENDED)

**Why Neon?**
- ✅ Free tier: 0.5 GB storage, 100 compute hours/month
- ✅ Auto-scales to zero (no cost when idle)
- ✅ Instant database branching for dev/staging/prod
- ✅ Built-in connection pooling
- ✅ No server management
- ✅ Perfect for Next.js serverless functions

**Setup Steps:**

1. **Create Neon Account**
   - Go to https://neon.tech
   - Sign up (free tier available)
   - Create new project: `emll-activityhub`

2. **Run Database Scripts**
   - In Neon Console, open SQL Editor
   - Copy & paste contents of `schema.sql` → Run
   - Copy & paste contents of `seed.sql` → Run
   - ✅ Done!

3. **Get Connection String**
   - Copy the pooled connection string from Neon Console
   - Format: `postgresql://user:pass@ep-xxx-pooler.region.aws.neon.tech/neondb`

4. **Configure Application**
   ```powershell
   # Install Neon serverless driver
   pnpm add @neondatabase/serverless
   
   # Add to .env.local
   DATABASE_URL_POOLED=postgresql://...
   ```

5. **Use Database Connection**
   - Copy `lib/neon-db.js` to your project
   - Use in API routes (see examples in `api-examples.js`)

📖 **Detailed Guide**: See `setup-neon.md` for complete instructions!

---

### Option 2: Local PostgreSQL

**Use this if you want to run PostgreSQL locally instead of cloud**

#### Prerequisites
1. Install PostgreSQL from https://www.postgresql.org/download/windows/
2. During installation, note your password for the `postgres` user

#### Setup Steps
```powershell
# Navigate to database folder
cd "e:\Ujjandotcom\Altertec\EMLLCOMMS\EMLLCOMMS\emll-app\database"

# Run the PostgreSQL setup script
.\setup-postgres.ps1
```

Or manually:
```powershell
# Create database
psql -U postgres -c "CREATE DATABASE emll_activityhub;"

# Run schema
psql -U postgres -d emll_activityhub -f schema.sql

# Run seed data
psql -U postgres -d emll_activityhub -f seed.sql
```

---

### Option 3: MySQL

#### Prerequisites
1. Install MySQL from https://dev.mysql.com/downloads/installer/
2. Note your root password during installation

#### Setup Steps
```powershell
# Navigate to database folder
cd "e:\Ujjandotcom\Altertec\EMLLCOMMS\EMLLCOMMS\emll-app\database"

# Run the MySQL setup script
.\setup-mysql.ps1
```

Or manually:
```powershell
# Create database
mysql -u root -p -e "CREATE DATABASE emll_activityhub CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"

# Run schema
mysql -u root -p emll_activityhub < schema.sql

# Run seed data
mysql -u root -p emll_activityhub < seed.sql
```

---

### Option 4: SQLite (Quick Testing)

```powershell
# Install SQLite (if not installed)
# Download from https://www.sqlite.org/download.html

# Create database and run scripts
sqlite3 emll_activityhub.db < schema.sql
sqlite3 emll_activityhub.db < seed.sql
```

## Verify Installation

After setup, verify your data:

```sql
-- Check record counts
SELECT 'Users' as table_name, COUNT(*) as count FROM users
UNION ALL
SELECT 'Projects', COUNT(*) FROM projects
UNION ALL
SELECT 'Activities', COUNT(*) FROM activities
UNION ALL
SELECT 'Events', COUNT(*) FROM events
UNION ALL
SELECT 'Boards', COUNT(*) FROM boards;

-- Expected output:
-- Users: 7
-- Projects: 4
-- Activities: 80+
-- Events: 80+
-- Boards: 4
```

## Connection Strings

### Neon DB (Recommended)
```
# Use pooled connection for API routes
DATABASE_URL_POOLED=postgresql://user:pass@ep-xxx-pooler.region.aws.neon.tech/neondb?sslmode=require

# Use direct connection for migrations
DATABASE_URL=postgresql://user:pass@ep-xxx.region.aws.neon.tech/neondb?sslmode=require
```

### PostgreSQL
```
postgresql://postgres:YOUR_PASSWORD@localhost:5432/emll_activityhub
```

### MySQL
```
mysql://root:YOUR_PASSWORD@localhost:3306/emll_activityhub
```

### SQLite
```
sqlite://./emll_activityhub.db
```

## Next Steps: Connect Application to Database

After setting up the database, you need to:

### 1. Install Database Driver
```powershell
# For PostgreSQL
pnpm add pg

# For MySQL
pnpm add mysql2

# For SQLite
pnpm add better-sqlite3
```

### 2. Create API Routes

Create `/pages/api/` folder with the following endpoints:

#### `/pages/api/users.js`
```javascript
import { query } from '../../lib/db';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const users = await query('SELECT * FROM users');
    res.json(users);
  }
  // Add POST, PUT, DELETE methods
}
```

#### `/pages/api/activities.js`
```javascript
import { query } from '../../lib/db';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const { username, start, end } = req.query;
    let sql = 'SELECT * FROM activities WHERE 1=1';
    const params = [];
    
    if (username) {
      sql += ' AND username = $1';
      params.push(username);
    }
    
    const activities = await query(sql, params);
    res.json(activities);
  }
  
  if (req.method === 'POST') {
    const { title, location, datetime, username } = req.body;
    const result = await query(
      'INSERT INTO activities (id, title, location, datetime, created_by, username) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [Date.now().toString(), title, location, datetime, req.user.fullName, username]
    );
    res.json(result[0]);
  }
}
```

### 3. Create Database Connection (`/lib/db.js`)

```javascript
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false
});

export async function query(text, params) {
  const result = await pool.query(text, params);
  return result.rows;
}
```

### 4. Update Environment Variables

Create `.env.local`:
```env
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/emll_activityhub
```

### 5. Replace State Management

In `App.jsx`, replace:
```javascript
const [activities, setActivities] = useState([]);
```

With:
```javascript
const [activities, setActivities] = useState([]);

useEffect(() => {
  fetch('/api/activities')
    .then(res => res.json())
    .then(data => setActivities(data));
}, []);
```

## Security Considerations

⚠️ **IMPORTANT**: The seed data contains plain-text passwords for demo purposes.

**Before production:**
1. Hash all passwords using bcrypt
2. Implement proper authentication (JWT, sessions)
3. Add input validation and sanitization
4. Use prepared statements (already done in schema)
5. Enable SSL for database connections
6. Set up proper user roles and permissions

## Troubleshooting

### Connection Issues
- Ensure PostgreSQL/MySQL service is running
- Check firewall settings (allow port 5432 for PostgreSQL, 3306 for MySQL)
- Verify credentials in connection string

### Permission Errors
```sql
-- Grant permissions (PostgreSQL)
GRANT ALL PRIVILEGES ON DATABASE emll_activityhub TO postgres;
GRANT ALL PRIVILEGES ON ALL TABLES IN SCHEMA public TO postgres;
```

### Data Import Errors
- Check for special characters in SQL file
- Ensure correct character encoding (UTF-8)
- Verify PostgreSQL/MySQL version compatibility

## Migration Path

**Current State**: Hardcoded data in React → localStorage
**Target State**: PostgreSQL/MySQL → REST API → React

**Migration Steps**:
1. ✅ Create database schema (done)
2. ✅ Export hardcoded data to SQL (done)
3. ⏳ Install database and run scripts (you do this)
4. ⏳ Create API routes
5. ⏳ Update React components to use API
6. ⏳ Test thoroughly
7. ⏳ Deploy

## Support

If you need help with database setup or API integration, refer to:
- PostgreSQL Docs: https://www.postgresql.org/docs/
- Next.js API Routes: https://nextjs.org/docs/api-routes/introduction
- Node.js PostgreSQL: https://node-postgres.com/

---

**Last Updated**: November 7, 2025
**Database Version**: 1.0.0
