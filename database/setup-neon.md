# 🚀 Neon DB Setup Guide

## What is Neon DB?

Neon is a serverless PostgreSQL database platform that:
- ✅ Automatically scales to zero when not in use (cost-effective)
- ✅ Provides instant branching for dev/staging/prod
- ✅ Offers generous free tier (0.5 GB storage, 100 hours compute/month)
- ✅ Has built-in connection pooling
- ✅ No server management required

**Perfect for this project!**

---

## Step 1: Create Neon Account & Database

### 1.1 Sign Up for Neon
1. Go to https://neon.tech
2. Click "Sign Up" (free tier available)
3. Sign in with GitHub, Google, or Email

### 1.2 Create a New Project
1. Click "Create a project"
2. Project name: `emll-activityhub`
3. Region: Choose closest to your users (e.g., US East, Europe)
4. PostgreSQL version: 15+ (latest)
5. Click "Create project"

### 1.3 Get Connection String
After project creation, you'll see:
```
Connection string (with pooling):
postgresql://username:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require
```

**Copy this!** You'll need it later.

---

## Step 2: Run Database Schema & Seed Data

### Option A: Using Neon SQL Editor (Easiest) ⭐

1. In Neon Console, click "SQL Editor"
2. Copy contents of `schema.sql`
3. Paste into SQL Editor
4. Click "Run"
5. Copy contents of `seed.sql`
6. Paste into SQL Editor
7. Click "Run"

✅ Done! Your database is ready.

### Option B: Using psql Command Line

```powershell
# Install psql if not already installed
# Download from: https://www.postgresql.org/download/windows/

# Navigate to database folder
cd "e:\Ujjandotcom\Altertec\EMLLCOMMS\EMLLCOMMS\emll-app\database"

# Run schema (replace with your connection string)
psql "postgresql://username:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require" -f schema.sql

# Run seed data
psql "postgresql://username:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require" -f seed.sql
```

### Option C: Using Neon CLI

```powershell
# Install Neon CLI
npm install -g neonctl

# Login
neonctl auth

# Create branch (optional - for dev environment)
neonctl branches create --name dev

# Run SQL files
neonctl sql-execute --file schema.sql --branch main
neonctl sql-execute --file seed.sql --branch main
```

---

## Step 3: Configure Your Application

### 3.1 Install Dependencies

```powershell
# Navigate to project root
cd "e:\Ujjandotcom\Altertec\EMLLCOMMS\EMLLCOMMS\emll-app"

# Install PostgreSQL driver (serverless-optimized)
pnpm add @neondatabase/serverless

# OR use standard pg driver with connection pooling
pnpm add pg

# Install bcrypt for password hashing
pnpm add bcrypt
```

### 3.2 Create Environment Variables

Create `.env.local` in project root:

```env
# Neon Database Connection (with pooling)
DATABASE_URL=postgresql://username:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require

# Neon Pooled Connection (recommended for serverless)
DATABASE_URL_POOLED=postgresql://username:password@ep-xxx-pooler.region.aws.neon.tech/neondb?sslmode=require

# App Settings
NODE_ENV=development
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

**Important:** 
- Use `DATABASE_URL_POOLED` for API routes (connection pooling)
- Use `DATABASE_URL` for migrations/scripts

---

## Step 4: Create Database Connection

### Option A: Using @neondatabase/serverless (Recommended for Serverless)

Create `lib/neon-db.js`:

```javascript
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL_POOLED);

export async function query(text, params = []) {
  try {
    const result = await sql(text, params);
    return result;
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
}

// Example usage:
// const users = await query('SELECT * FROM users WHERE role = $1', ['admin']);
```

### Option B: Using pg with Connection Pooling

Create `lib/db.js`:

```javascript
import { Pool } from 'pg';

// Use pooled connection for better performance
const pool = new Pool({
  connectionString: process.env.DATABASE_URL_POOLED,
  max: 10, // Maximum connections in pool
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

export async function query(text, params) {
  const start = Date.now();
  try {
    const result = await pool.query(text, params);
    const duration = Date.now() - start;
    console.log('Executed query', { text, duration, rows: result.rowCount });
    return result.rows;
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
}

export async function getClient() {
  return await pool.connect();
}
```

---

## Step 5: Create API Routes

Create `pages/api/activities.js`:

```javascript
import { query } from '../../lib/neon-db'; // or '../../lib/db'

export default async function handler(req, res) {
  try {
    if (req.method === 'GET') {
      const activities = await query(
        'SELECT * FROM activities ORDER BY datetime DESC LIMIT 100'
      );
      return res.status(200).json(activities);
    }

    if (req.method === 'POST') {
      const { title, location, datetime, username } = req.body;
      
      const result = await query(
        `INSERT INTO activities (id, title, location, datetime, created_by, username) 
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
        [Date.now().toString(), title, location, datetime, 'User', username]
      );
      
      return res.status(201).json(result[0]);
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('API Error:', error);
    return res.status(500).json({ error: error.message });
  }
}
```

---

## Step 6: Update React Components

Update `src/App.jsx`:

**Before** (hardcoded):
```javascript
const [activities, setActivities] = useState([]);

useEffect(() => {
  const seedActivities = [...]; // Hardcoded
  setActivities(seedActivities);
}, []);
```

**After** (using API):
```javascript
const [activities, setActivities] = useState([]);
const [loading, setLoading] = useState(true);

useEffect(() => {
  async function fetchActivities() {
    try {
      const response = await fetch('/api/activities');
      const data = await response.json();
      setActivities(data);
    } catch (error) {
      console.error('Failed to fetch activities:', error);
    } finally {
      setLoading(false);
    }
  }
  
  fetchActivities();
}, []);
```

---

## Step 7: Verify Setup

### 7.1 Test Database Connection

Create `scripts/test-db.js`:

```javascript
import { query } from '../lib/neon-db.js';

async function testConnection() {
  try {
    console.log('Testing Neon DB connection...');
    
    const result = await query('SELECT NOW()');
    console.log('✅ Connected! Server time:', result[0].now);
    
    const counts = await query(`
      SELECT 'Users' as table_name, COUNT(*) as count FROM users
      UNION ALL
      SELECT 'Activities', COUNT(*) FROM activities
      UNION ALL
      SELECT 'Events', COUNT(*) FROM events
      UNION ALL
      SELECT 'Projects', COUNT(*) FROM projects
    `);
    
    console.log('\nRecord counts:');
    counts.forEach(row => {
      console.log(`  ${row.table_name}: ${row.count}`);
    });
    
  } catch (error) {
    console.error('❌ Connection failed:', error);
  }
}

testConnection();
```

Run test:
```powershell
node scripts/test-db.js
```

### 7.2 Expected Output
```
Testing Neon DB connection...
✅ Connected! Server time: 2025-11-07 12:34:56

Record counts:
  Users: 7
  Activities: 80+
  Events: 80+
  Projects: 4
```

---

## Neon DB Features & Best Practices

### ✅ Connection Pooling
Always use the pooled connection string for API routes:
```
DATABASE_URL_POOLED=postgresql://...@ep-xxx-pooler.region.aws.neon.tech/...
```

### ✅ Branching (Dev/Staging/Prod)
```bash
# Create development branch
neonctl branches create --name dev

# Get dev connection string
neonctl connection-string dev

# Update .env.development.local with dev branch connection string
```

### ✅ Auto-Scaling
- Neon automatically scales compute to zero when idle
- Wakes up in ~1 second on first request
- Perfect for development and low-traffic apps

### ✅ Monitoring
- View query performance in Neon Console
- Check connection stats
- Monitor storage usage

### ✅ Backups
- Neon automatically backs up your data
- Point-in-time recovery available
- Branch your production database for safe testing

---

## Cost Optimization

### Free Tier Includes:
- ✅ 0.5 GB storage
- ✅ 100 compute hours/month
- ✅ Unlimited branches (up to 10 per project)
- ✅ Auto-scaling to zero

### Tips:
1. Use branching for dev/test environments
2. Enable auto-suspend (default: 5 minutes idle)
3. Use connection pooling to reduce connections
4. Monitor usage in Neon Console

---

## Troubleshooting

### "Connection timeout"
- Check your connection string is correct
- Ensure `sslmode=require` is in the connection string
- Verify firewall isn't blocking port 5432

### "Too many connections"
- Use the pooled connection string (`-pooler.` endpoint)
- Reduce `max` connections in pool configuration
- Check for connection leaks in your code

### "SSL connection required"
- Always include `?sslmode=require` in connection string
- Neon requires SSL for all connections

### "Database does not exist"
- Verify you're using the correct database name
- Check the connection string from Neon Console

---

## Next Steps

1. ✅ Create Neon account
2. ✅ Run schema.sql in SQL Editor
3. ✅ Run seed.sql in SQL Editor
4. ✅ Copy connection string to .env.local
5. ✅ Install @neondatabase/serverless
6. ✅ Create lib/neon-db.js
7. ✅ Create API routes
8. ✅ Update React components
9. ✅ Test everything
10. ✅ Deploy!

---

## Useful Links

- **Neon Console**: https://console.neon.tech
- **Neon Docs**: https://neon.tech/docs
- **Neon CLI**: https://neon.tech/docs/reference/neon-cli
- **Serverless Driver**: https://neon.tech/docs/serverless/serverless-driver

---

**Questions?** Check the Neon documentation or join their Discord community!

**Ready to start?** Go to https://neon.tech and create your free account! 🚀
