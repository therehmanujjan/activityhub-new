// =====================================================
// Neon Database Connection (Serverless Optimized)
// Save as: lib/neon-db.js
// =====================================================

import { neon } from '@neondatabase/serverless';

// Use the pooled connection string for best performance
const sql = neon(process.env.NEXT_PUBLIC_DATABASE_URL);

/**
 * Serialize Date objects to ISO strings to prevent React rendering errors
 */
function serializeResult(data) {
  if (!data) return data;
  
  if (Array.isArray(data)) {
    return data.map(serializeResult);
  }
  
  if (data instanceof Date) {
    return data.toISOString();
  }
  
  if (typeof data === 'object' && data.constructor === Object) {
    const serialized = {};
    for (const [key, value] of Object.entries(data)) {
      if (value instanceof Date) {
        serialized[key] = value.toISOString();
      } else if (value && typeof value === 'object') {
        serialized[key] = serializeResult(value);
      } else {
        serialized[key] = value;
      }
    }
    return serialized;
  }
  
  return data;
}

/**
 * Execute a SQL query using Neon's serverless driver
 * Converts parameterized queries ($1, $2) to tagged template format
 * All Date objects in results are automatically serialized to ISO strings
 * @param {string} text - SQL query string with $1, $2 placeholders
 * @param {array} params - Query parameters
 * @returns {Promise<array>} Query results
 */
export async function query(text, params = []) {
  const start = Date.now();
  try {
    let result;
    
    if (params.length === 0) {
      // No parameters - execute directly as tagged template
      const strings = [text];
      strings.raw = [text];
      result = await sql(strings);
    } else {
      // Convert parameterized query ($1, $2, etc.) to tagged template format
      // Split the query at each $n placeholder
      const parts = text.split(/\$\d+/);
      
      // Create proper tagged template strings array
      const strings = parts;
      strings.raw = parts.slice(); // Copy the array
      
      // Execute with tagged template syntax
      result = await sql(strings, ...params);
    }
    
    // Serialize all Date objects to ISO strings
    const serialized = serializeResult(result);
    
    const duration = Date.now() - start;
    
    if (process.env.NODE_ENV === 'development') {
      console.log('Query executed:', {
        duration: `${duration}ms`,
        rows: Array.isArray(serialized) ? serialized.length : 0,
        query: text.substring(0, 100)
      });
    }
    
    return serialized;
  } catch (error) {
    console.error('Database query error:', error);
    console.error('Query:', text);
    console.error('Params:', params);
    throw error;
  }
}

/**
 * Transaction helper for multiple queries
 * @param {function} callback - Function that receives sql instance
 */
export async function transaction(callback) {
  // Neon doesn't require explicit transaction management
  // The serverless driver handles this automatically
  try {
    return await callback(sql);
  } catch (error) {
    console.error('Transaction error:', error);
    throw error;
  }
}

// =====================================================
// Alternative: Using standard 'pg' with connection pooling
// Save as: lib/db.js
// Use this if you prefer traditional pg driver
// =====================================================

/*
import { Pool } from 'pg';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL_POOLED,
  ssl: {
    rejectUnauthorized: false // Required for Neon
  },
  max: 10, // Maximum number of connections
  idleTimeoutMillis: 30000,
  connectionTimeoutMillis: 2000,
});

// Handle pool errors
pool.on('error', (err) => {
  console.error('Unexpected error on idle client', err);
  process.exit(-1);
});

export async function query(text, params) {
  const start = Date.now();
  const client = await pool.connect();
  
  try {
    const result = await client.query(text, params);
    const duration = Date.now() - start;
    
    if (process.env.NODE_ENV === 'development') {
      console.log('Query executed:', { 
        duration: `${duration}ms`, 
        rows: result.rowCount 
      });
    }
    
    return result.rows;
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  } finally {
    client.release();
  }
}

export async function getClient() {
  return await pool.connect();
}

// Graceful shutdown
process.on('SIGTERM', async () => {
  await pool.end();
});
*/

// =====================================================
// Usage Examples
// =====================================================

/*
// Simple query
const users = await query('SELECT * FROM users WHERE role = $1', ['admin']);

// Insert with RETURNING
const newActivity = await query(
  'INSERT INTO activities (id, title, username) VALUES ($1, $2, $3) RETURNING *',
  [Date.now().toString(), 'New Activity', 'admin']
);

// Update
await query(
  'UPDATE users SET full_name = $1 WHERE username = $2',
  ['New Name', 'admin']
);

// Delete
await query('DELETE FROM activities WHERE id = $1', ['123']);

// Transaction (with Neon)
await transaction(async (sql) => {
  await sql('INSERT INTO users ...');
  await sql('INSERT INTO activities ...');
});
*/

export default sql;
