// =====================================================
// Database Connection Module
// Save as: lib/db.js
// =====================================================

import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.NODE_ENV === 'production' 
    ? { rejectUnauthorized: false } 
    : false,
  max: 20,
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

// =====================================================
// API Route: Users
// Save as: pages/api/users.js
// =====================================================

import { query } from '../../lib/db';
import bcrypt from 'bcrypt';

export default async function handler(req, res) {
  try {
    // GET all users
    if (req.method === 'GET') {
      const users = await query(
        'SELECT id, username, full_name, role, department FROM users ORDER BY full_name'
      );
      return res.status(200).json(users);
    }

    // POST create user
    if (req.method === 'POST') {
      const { username, password, fullName, role, department } = req.body;

      // Validate required fields
      if (!username || !password || !fullName || !role) {
        return res.status(400).json({ error: 'Missing required fields' });
      }

      // Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      const result = await query(
        `INSERT INTO users (id, username, password, full_name, role, department) 
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING id, username, full_name, role, department`,
        [Date.now().toString(), username, hashedPassword, fullName, role, department]
      );

      return res.status(201).json(result[0]);
    }

    // PUT update user
    if (req.method === 'PUT') {
      const { id, fullName, role, department } = req.body;

      const result = await query(
        `UPDATE users SET full_name = $1, role = $2, department = $3, updated_at = CURRENT_TIMESTAMP 
         WHERE id = $4 RETURNING id, username, full_name, role, department`,
        [fullName, role, department, id]
      );

      if (result.length === 0) {
        return res.status(404).json({ error: 'User not found' });
      }

      return res.status(200).json(result[0]);
    }

    // DELETE user
    if (req.method === 'DELETE') {
      const { id } = req.query;

      await query('DELETE FROM users WHERE id = $1', [id]);

      return res.status(204).end();
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('API Error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

// =====================================================
// API Route: Activities
// Save as: pages/api/activities.js
// =====================================================

import { query } from '../../lib/db';

export default async function handler(req, res) {
  try {
    // GET activities with filters
    if (req.method === 'GET') {
      const { username, startDate, endDate, location, limit = 100 } = req.query;

      let sql = 'SELECT * FROM activities WHERE 1=1';
      const params = [];
      let paramCount = 1;

      if (username) {
        sql += ` AND username = $${paramCount}`;
        params.push(username);
        paramCount++;
      }

      if (startDate) {
        sql += ` AND datetime >= $${paramCount}`;
        params.push(startDate);
        paramCount++;
      }

      if (endDate) {
        sql += ` AND datetime <= $${paramCount}`;
        params.push(endDate);
        paramCount++;
      }

      if (location) {
        sql += ` AND location ILIKE $${paramCount}`;
        params.push(`%${location}%`);
        paramCount++;
      }

      sql += ` ORDER BY datetime DESC LIMIT $${paramCount}`;
      params.push(parseInt(limit));

      const activities = await query(sql, params);
      return res.status(200).json(activities);
    }

    // POST create activity
    if (req.method === 'POST') {
      const { title, location, datetime, createdBy, username } = req.body;

      if (!title || !username) {
        return res.status(400).json({ error: 'Title and username are required' });
      }

      const result = await query(
        `INSERT INTO activities (id, title, location, datetime, created_by, username) 
         VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
        [
          Date.now().toString(),
          title,
          location || '',
          datetime || new Date().toISOString(),
          createdBy,
          username
        ]
      );

      return res.status(201).json(result[0]);
    }

    // PUT update activity
    if (req.method === 'PUT') {
      const { id, title, location, datetime } = req.body;

      const result = await query(
        `UPDATE activities SET title = $1, location = $2, datetime = $3, updated_at = CURRENT_TIMESTAMP 
         WHERE id = $4 RETURNING *`,
        [title, location, datetime, id]
      );

      if (result.length === 0) {
        return res.status(404).json({ error: 'Activity not found' });
      }

      return res.status(200).json(result[0]);
    }

    // DELETE activity
    if (req.method === 'DELETE') {
      const { id } = req.query;

      await query('DELETE FROM activities WHERE id = $1', [id]);

      return res.status(204).end();
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('API Error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

// =====================================================
// API Route: Events (Calendar)
// Save as: pages/api/events.js
// =====================================================

import { query } from '../../lib/db';

export default async function handler(req, res) {
  try {
    // GET events
    if (req.method === 'GET') {
      const { username, month, year } = req.query;

      let sql = 'SELECT * FROM events WHERE 1=1';
      const params = [];
      let paramCount = 1;

      if (username) {
        sql += ` AND username = $${paramCount}`;
        params.push(username);
        paramCount++;
      }

      if (month && year) {
        const startDate = new Date(year, month - 1, 1);
        const endDate = new Date(year, month, 0, 23, 59, 59);
        sql += ` AND datetime >= $${paramCount} AND datetime <= $${paramCount + 1}`;
        params.push(startDate.toISOString(), endDate.toISOString());
        paramCount += 2;
      }

      sql += ' ORDER BY datetime ASC';

      const events = await query(sql, params);
      return res.status(200).json(events);
    }

    // POST create event
    if (req.method === 'POST') {
      const { title, datetime, location, username } = req.body;

      if (!title || !username) {
        return res.status(400).json({ error: 'Title and username are required' });
      }

      const result = await query(
        `INSERT INTO events (id, title, datetime, location, username) 
         VALUES ($1, $2, $3, $4, $5) RETURNING *`,
        [Date.now().toString(), title, datetime || new Date().toISOString(), location || '', username]
      );

      return res.status(201).json(result[0]);
    }

    // PUT update event
    if (req.method === 'PUT') {
      const { id, title, datetime, location } = req.body;

      const result = await query(
        `UPDATE events SET title = $1, datetime = $2, location = $3, updated_at = CURRENT_TIMESTAMP 
         WHERE id = $4 RETURNING *`,
        [title, datetime, location, id]
      );

      if (result.length === 0) {
        return res.status(404).json({ error: 'Event not found' });
      }

      return res.status(200).json(result[0]);
    }

    // DELETE event
    if (req.method === 'DELETE') {
      const { id } = req.query;

      await query('DELETE FROM events WHERE id = $1', [id]);

      return res.status(204).end();
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('API Error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

// =====================================================
// API Route: Projects
// Save as: pages/api/projects.js
// =====================================================

import { query, getClient } from '../../lib/db';

export default async function handler(req, res) {
  try {
    // GET projects
    if (req.method === 'GET') {
      const projects = await query(`
        SELECT p.*, 
               json_agg(json_build_object('username', ptm.username, 'name', ptm.team_member_name)) as team
        FROM projects p
        LEFT JOIN project_team_members ptm ON p.id = ptm.project_id
        GROUP BY p.id
        ORDER BY p.start_date DESC
      `);
      return res.status(200).json(projects);
    }

    // POST create project
    if (req.method === 'POST') {
      const { name, status, client, startDate, endDate, teamUsernames } = req.body;

      if (!name || !client) {
        return res.status(400).json({ error: 'Name and client are required' });
      }

      const dbClient = await getClient();
      
      try {
        await dbClient.query('BEGIN');

        // Insert project
        const projectResult = await dbClient.query(
          `INSERT INTO projects (id, name, status, client, start_date, end_date) 
           VALUES ($1, $2, $3, $4, $5, $6) RETURNING *`,
          [Date.now().toString(), name, status || 'planning', client, startDate, endDate]
        );

        const project = projectResult.rows[0];

        // Insert team members
        if (teamUsernames && teamUsernames.length > 0) {
          for (const username of teamUsernames) {
            const userResult = await dbClient.query(
              'SELECT full_name FROM users WHERE username = $1',
              [username]
            );

            if (userResult.rows.length > 0) {
              await dbClient.query(
                `INSERT INTO project_team_members (project_id, username, team_member_name) 
                 VALUES ($1, $2, $3)`,
                [project.id, username, userResult.rows[0].full_name]
              );
            }
          }
        }

        await dbClient.query('COMMIT');
        return res.status(201).json(project);
      } catch (error) {
        await dbClient.query('ROLLBACK');
        throw error;
      } finally {
        dbClient.release();
      }
    }

    // DELETE project
    if (req.method === 'DELETE') {
      const { id } = req.query;

      await query('DELETE FROM projects WHERE id = $1', [id]);

      return res.status(204).end();
    }

    return res.status(405).json({ error: 'Method not allowed' });
  } catch (error) {
    console.error('API Error:', error);
    return res.status(500).json({ error: 'Internal server error' });
  }
}

// =====================================================
// Environment Variables (.env.local)
// =====================================================

/*
# PostgreSQL
DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/emll_activityhub

# MySQL
DATABASE_URL=mysql://root:YOUR_PASSWORD@localhost:3306/emll_activityhub

# SQLite
DATABASE_URL=sqlite:./emll_activityhub.db

# Other settings
NODE_ENV=development
NEXT_PUBLIC_API_URL=http://localhost:3000/api
*/

// =====================================================
// Package Dependencies to Install
// =====================================================

/*
# Install database driver
pnpm add pg           # PostgreSQL
pnpm add mysql2       # MySQL
pnpm add better-sqlite3  # SQLite

# Install bcrypt for password hashing
pnpm add bcrypt
pnpm add -D @types/bcrypt

# Install for API validation (optional but recommended)
pnpm add zod          # Schema validation
pnpm add next-connect # Better API routing
*/
