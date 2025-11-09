# 🎯 Neon DB Quick Reference

## 🚀 Setup Checklist

- [ ] Create account at https://neon.tech
- [ ] Create project: `emll-activityhub`
- [ ] Run `schema.sql` in SQL Editor
- [ ] Run `seed.sql` in SQL Editor
- [ ] Copy connection string
- [ ] Add to `.env.local`
- [ ] Install `@neondatabase/serverless`
- [ ] Create `lib/neon-db.js`
- [ ] Create API routes
- [ ] Update React components
- [ ] Test everything
- [ ] Deploy!

---

## 📝 Connection Strings

```env
# .env.local

# Pooled (use for API routes)
DATABASE_URL_POOLED=postgresql://username:password@ep-xxx-pooler.region.aws.neon.tech/neondb?sslmode=require

# Direct (use for migrations)
DATABASE_URL=postgresql://username:password@ep-xxx.region.aws.neon.tech/neondb?sslmode=require
```

---

## 💻 Code Examples

### Database Connection (`lib/neon-db.js`)
```javascript
import { neon } from '@neondatabase/serverless';

const sql = neon(process.env.DATABASE_URL_POOLED);

export async function query(text, params = []) {
  return await sql(text, params);
}
```

### API Route Example (`pages/api/activities.js`)
```javascript
import { query } from '../../lib/neon-db';

export default async function handler(req, res) {
  if (req.method === 'GET') {
    const activities = await query('SELECT * FROM activities ORDER BY datetime DESC');
    return res.json(activities);
  }
  
  if (req.method === 'POST') {
    const { title, location, datetime, username } = req.body;
    const result = await query(
      'INSERT INTO activities (id, title, location, datetime, created_by, username) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *',
      [Date.now().toString(), title, location, datetime, 'User', username]
    );
    return res.json(result[0]);
  }
}
```

### React Component Update
```javascript
// BEFORE (hardcoded)
const [activities, setActivities] = useState([]);
useEffect(() => {
  const hardcodedData = [...];
  setActivities(hardcodedData);
}, []);

// AFTER (from Neon DB)
const [activities, setActivities] = useState([]);
useEffect(() => {
  fetch('/api/activities')
    .then(res => res.json())
    .then(data => setActivities(data));
}, []);
```

---

## 🔍 Useful SQL Queries

### Check Record Counts
```sql
SELECT 'Users' as table_name, COUNT(*) as count FROM users
UNION ALL
SELECT 'Activities', COUNT(*) FROM activities
UNION ALL
SELECT 'Events', COUNT(*) FROM events
UNION ALL
SELECT 'Projects', COUNT(*) FROM projects;
```

### View Sample Data
```sql
-- Users
SELECT username, full_name, role FROM users;

-- Recent Activities
SELECT title, location, datetime, created_by 
FROM activities 
ORDER BY datetime DESC 
LIMIT 10;

-- Upcoming Events
SELECT title, datetime, location 
FROM events 
WHERE datetime > NOW() 
ORDER BY datetime ASC 
LIMIT 10;
```

### Search Activities
```sql
-- By location
SELECT * FROM activities 
WHERE location ILIKE '%Qatar%';

-- By date range
SELECT * FROM activities 
WHERE datetime BETWEEN '2023-01-01' AND '2023-12-31';

-- By user
SELECT * FROM activities 
WHERE username = 'client_mgr';
```

---

## 📦 Dependencies

```json
{
  "dependencies": {
    "@neondatabase/serverless": "^0.9.0",
    "bcrypt": "^5.1.1"
  }
}
```

Install:
```bash
pnpm add @neondatabase/serverless bcrypt
```

---

## 🔐 Environment Variables

Create `.env.local`:
```env
# Neon Database
DATABASE_URL_POOLED=postgresql://...pooler...neon.tech/neondb?sslmode=require
DATABASE_URL=postgresql://...neon.tech/neondb?sslmode=require

# App Config
NODE_ENV=development
NEXT_PUBLIC_API_URL=http://localhost:3000/api
```

---

## 🎨 Neon Console Features

### SQL Editor
- Write and execute SQL queries
- View results in table format
- Save queries for reuse

### Tables
- Browse all tables
- View table structure
- See row counts

### Branches
- Create dev/staging branches
- Test changes safely
- Merge when ready

### Monitoring
- Query performance
- Connection stats
- Storage usage

---

## 🚨 Common Issues

### ❌ "Connection timeout"
**Fix**: Check connection string has `?sslmode=require`

### ❌ "Too many connections"
**Fix**: Use pooled connection string (`-pooler.` endpoint)

### ❌ "SSL required"
**Fix**: Add `?sslmode=require` to connection string

### ❌ "Database does not exist"
**Fix**: Verify database name in connection string

---

## 📊 Expected Data After Setup

| Table | Count | Description |
|-------|-------|-------------|
| users | 7 | Admin, clients, vendors |
| activities | 80+ | Business activities, meals, meetings |
| events | 80+ | Calendar events |
| projects | 4 | Active projects |
| boards | 4 | Kanban boards |
| board_cards | 17 | Tasks across boards |
| notifications | 1 | Welcome message |

---

## ⚡ Performance Tips

1. **Use Pooled Connections**
   ```javascript
   const sql = neon(process.env.DATABASE_URL_POOLED);
   ```

2. **Add Indexes** (already in schema)
   - `idx_activities_datetime`
   - `idx_activities_username`
   - `idx_events_datetime`

3. **Limit Results**
   ```sql
   SELECT * FROM activities LIMIT 100;
   ```

4. **Use Prepared Statements** (automatic with `$1`, `$2`)
   ```javascript
   await query('SELECT * FROM users WHERE role = $1', ['admin']);
   ```

---

## 🔗 Quick Links

- **Neon Console**: https://console.neon.tech
- **Neon Docs**: https://neon.tech/docs
- **Serverless Driver**: https://neon.tech/docs/serverless/serverless-driver
- **PostgreSQL Docs**: https://www.postgresql.org/docs/

---

## 📞 Support

- Neon Discord: https://discord.gg/neon
- Neon GitHub: https://github.com/neondatabase
- Email: support@neon.tech

---

**Ready?** Go to https://neon.tech and create your free database! 🚀
