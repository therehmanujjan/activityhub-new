// =====================================================
// Database Service Layer
// Centralized CRUD operations for all database tables
// =====================================================

import { query } from './neon-db.js';

// =====================================================
// USERS
// =====================================================

export async function getAllUsers() {
  const result = await query('SELECT * FROM users ORDER BY created_at DESC');
  return result;
}

export async function getUserByUsername(username) {
  const result = await query('SELECT * FROM users WHERE username = $1', [username]);
  return result[0];
}

export async function createUser(userData) {
  const { id, username, password, full_name, role, department } = userData;
  const result = await query(
    `INSERT INTO users (id, username, password, full_name, role, department, created_at, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
     RETURNING *`,
    [id, username, password, full_name, role, department]
  );
  return result[0];
}

export async function updateUser(id, userData) {
  const { full_name, role, department } = userData;
  const result = await query(
    `UPDATE users 
     SET full_name = $1, role = $2, department = $3, updated_at = NOW()
     WHERE id = $4
     RETURNING *`,
    [full_name, role, department, id]
  );
  return result[0];
}

export async function deleteUser(id) {
  await query('DELETE FROM users WHERE id = $1', [id]);
}

// =====================================================
// ACTIVITIES
// =====================================================

export async function getAllActivities() {
  const result = await query(`
    SELECT a.*, u.full_name as created_by_name
    FROM activities a
    LEFT JOIN users u ON a.username = u.username
    ORDER BY a.datetime DESC
  `);
  return result.map(row => ({
    id: row.id,
    title: row.title,
    location: row.location,
    datetime: row.datetime,
    createdBy: row.created_by || row.created_by_name,
    username: row.username
  }));
}

export async function getActivitiesByUsername(username) {
  const result = await query(
    `SELECT a.*, u.full_name as created_by_name
     FROM activities a
     LEFT JOIN users u ON a.username = u.username
     WHERE a.username = $1
     ORDER BY a.datetime DESC`,
    [username]
  );
  return result.map(row => ({
    id: row.id,
    title: row.title,
    location: row.location,
    datetime: row.datetime,
    createdBy: row.created_by || row.created_by_name,
    username: row.username
  }));
}

export async function createActivity(activityData) {
  const { id, title, location, datetime, created_by, username } = activityData;
  const result = await query(
    `INSERT INTO activities (id, title, location, datetime, created_by, username, created_at, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
     RETURNING *`,
    [id, title, location || null, datetime, created_by, username]
  );
  return {
    id: result[0].id,
    title: result[0].title,
    location: result[0].location,
    datetime: result[0].datetime,
    createdBy: result[0].created_by,
    username: result[0].username
  };
}

export async function updateActivity(id, activityData) {
  const { title, location, datetime } = activityData;
  const result = await query(
    `UPDATE activities 
     SET title = $1, location = $2, datetime = $3, updated_at = NOW()
     WHERE id = $4
     RETURNING *`,
    [title, location || null, datetime, id]
  );
  return {
    id: result[0].id,
    title: result[0].title,
    location: result[0].location,
    datetime: result[0].datetime,
    createdBy: result[0].created_by,
    username: result[0].username
  };
}

export async function deleteActivity(id) {
  await query('DELETE FROM activities WHERE id = $1', [id]);
}

// =====================================================
// EVENTS (CALENDAR)
// =====================================================

export async function getAllEvents() {
  const result = await query(`
    SELECT * FROM events ORDER BY datetime ASC
  `);
  return result.map(row => ({
    id: row.id,
    title: row.title,
    datetime: row.datetime,
    location: row.location,
    username: row.username
  }));
}

export async function getEventsByUsername(username) {
  const result = await query(
    'SELECT * FROM events WHERE username = $1 ORDER BY datetime ASC',
    [username]
  );
  return result.map(row => ({
    id: row.id,
    title: row.title,
    datetime: row.datetime,
    location: row.location,
    username: row.username
  }));
}

export async function createEvent(eventData) {
  const { id, title, datetime, location, username } = eventData;
  const result = await query(
    `INSERT INTO events (id, title, datetime, location, username, created_at, updated_at)
     VALUES ($1, $2, $3, $4, $5, NOW(), NOW())
     RETURNING *`,
    [id, title, datetime, location || null, username]
  );
  return {
    id: result[0].id,
    title: result[0].title,
    datetime: result[0].datetime,
    location: result[0].location,
    username: result[0].username
  };
}

export async function updateEvent(id, eventData) {
  const { title, datetime, location } = eventData;
  const result = await query(
    `UPDATE events 
     SET title = $1, datetime = $2, location = $3, updated_at = NOW()
     WHERE id = $4
     RETURNING *`,
    [title, datetime, location || null, id]
  );
  return {
    id: result[0].id,
    title: result[0].title,
    datetime: result[0].datetime,
    location: result[0].location,
    username: result[0].username
  };
}

export async function deleteEvent(id) {
  await query('DELETE FROM events WHERE id = $1', [id]);
}

// =====================================================
// PROJECTS
// =====================================================

export async function getAllProjects() {
  const result = await query(`
    SELECT p.*,
           ARRAY_AGG(DISTINCT ptm.team_member_name) FILTER (WHERE ptm.team_member_name IS NOT NULL) as team,
           ARRAY_AGG(DISTINCT ptm.username) FILTER (WHERE ptm.username IS NOT NULL) as team_usernames
    FROM projects p
    LEFT JOIN project_team_members ptm ON p.id = ptm.project_id
    GROUP BY p.id
    ORDER BY p.created_at DESC
  `);
  return result.map(row => ({
    id: row.id,
    name: row.name,
    status: row.status,
    client: row.client,
    startDate: row.start_date,
    endDate: row.end_date,
    team: row.team || [],
    teamUsernames: row.team_usernames || []
  }));
}

export async function getProjectById(id) {
  const result = await query(
    `SELECT p.*,
            ARRAY_AGG(DISTINCT ptm.team_member_name) FILTER (WHERE ptm.team_member_name IS NOT NULL) as team,
            ARRAY_AGG(DISTINCT ptm.username) FILTER (WHERE ptm.username IS NOT NULL) as team_usernames
     FROM projects p
     LEFT JOIN project_team_members ptm ON p.id = ptm.project_id
     WHERE p.id = $1
     GROUP BY p.id`,
    [id]
  );
  if (result.length === 0) return null;
  const row = result[0];
  return {
    id: row.id,
    name: row.name,
    status: row.status,
    client: row.client,
    startDate: row.start_date,
    endDate: row.end_date,
    team: row.team || [],
    teamUsernames: row.team_usernames || []
  };
}

export async function createProject(projectData) {
  const { id, name, status, client, startDate, endDate, team, teamUsernames } = projectData;
  
  // Insert project
  const result = await query(
    `INSERT INTO projects (id, name, status, client, start_date, end_date, created_at, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
     RETURNING *`,
    [id, name, status, client, startDate || null, endDate || null]
  );
  
  // Insert team members if provided
  if (team && Array.isArray(team) && teamUsernames && Array.isArray(teamUsernames)) {
    for (let i = 0; i < team.length; i++) {
      if (team[i] && teamUsernames[i]) {
        await query(
          `INSERT INTO project_team_members (project_id, username, team_member_name)
           VALUES ($1, $2, $3)
           ON CONFLICT DO NOTHING`,
          [id, teamUsernames[i], team[i]]
        );
      }
    }
  }
  
  return {
    id: result[0].id,
    name: result[0].name,
    status: result[0].status,
    client: result[0].client,
    startDate: result[0].start_date,
    endDate: result[0].end_date,
    team: team || [],
    teamUsernames: teamUsernames || []
  };
}

export async function updateProject(id, projectData) {
  const { name, status, client, startDate, endDate } = projectData;
  const result = await query(
    `UPDATE projects 
     SET name = $1, status = $2, client = $3, start_date = $4, end_date = $5, updated_at = NOW()
     WHERE id = $6
     RETURNING *`,
    [name, status, client, startDate || null, endDate || null, id]
  );
  return {
    id: result[0].id,
    name: result[0].name,
    status: result[0].status,
    client: result[0].client,
    startDate: result[0].start_date,
    endDate: result[0].end_date
  };
}

export async function deleteProject(id) {
  // Team members will be deleted automatically due to CASCADE
  await query('DELETE FROM projects WHERE id = $1', [id]);
}

// =====================================================
// BOARDS
// =====================================================

export async function getAllBoards() {
  const boardsResult = await query('SELECT * FROM boards ORDER BY created_at DESC');
  const boards = [];
  
  for (const board of boardsResult) {
    const columnsResult = await query(
      'SELECT * FROM board_columns WHERE board_id = $1 ORDER BY position ASC',
      [board.id]
    );
    
    const columns = [];
    for (const column of columnsResult) {
      const cardsResult = await query(
        'SELECT * FROM board_cards WHERE column_id = $1 ORDER BY position ASC',
        [column.id]
      );
      
      columns.push({
        id: column.id,
        name: column.name,
        cards: cardsResult.map(card => ({
          id: card.id,
          title: card.title,
          description: card.description,
          assignee: card.assignee,
          priority: card.priority
        }))
      });
    }
    
    boards.push({
      id: board.id,
      name: board.name,
      columns
    });
  }
  
  return boards;
}

export async function createBoard(boardData) {
  const { id, name, columns } = boardData;
  
  // Insert board
  const result = await query(
    `INSERT INTO boards (id, name, created_at, updated_at)
     VALUES ($1, $2, NOW(), NOW())
     RETURNING *`,
    [id, name]
  );
  
  // Insert columns if provided
  if (columns && Array.isArray(columns)) {
    for (let i = 0; i < columns.length; i++) {
      const column = columns[i];
      await query(
        `INSERT INTO board_columns (id, board_id, name, position)
         VALUES ($1, $2, $3, $4)`,
        [column.id, id, column.name, i]
      );
      
      // Insert cards if provided
      if (column.cards && Array.isArray(column.cards)) {
        for (let j = 0; j < column.cards.length; j++) {
          const card = column.cards[j];
          await query(
            `INSERT INTO board_cards (id, column_id, title, description, assignee, priority, position)
             VALUES ($1, $2, $3, $4, $5, $6, $7)`,
            [card.id, column.id, card.title, card.description || null, card.assignee || null, card.priority || 'medium', j]
          );
        }
      }
    }
  }
  
  return { id: result[0].id, name: result[0].name, columns: columns || [] };
}

export async function addCardToBoard(boardId, columnId, cardData) {
  const { id, title, description, assignee, priority } = cardData;
  
  // Get current max position in column
  const posResult = await query(
    'SELECT COALESCE(MAX(position), -1) + 1 as next_pos FROM board_cards WHERE column_id = $1',
    [columnId]
  );
  const position = posResult[0].next_pos;
  
  const result = await query(
    `INSERT INTO board_cards (id, column_id, title, description, assignee, priority, position, created_at, updated_at)
     VALUES ($1, $2, $3, $4, $5, $6, $7, NOW(), NOW())
     RETURNING *`,
    [id, columnId, title, description || null, assignee || null, priority || 'medium', position]
  );
  
  return {
    id: result[0].id,
    title: result[0].title,
    description: result[0].description,
    assignee: result[0].assignee,
    priority: result[0].priority
  };
}

export async function deleteCard(cardId) {
  await query('DELETE FROM board_cards WHERE id = $1', [cardId]);
}

// =====================================================
// NOTES
// =====================================================

export async function getAllNotes() {
  const result = await query('SELECT * FROM notes ORDER BY created_at DESC');
  return result.map(row => ({
    id: row.id,
    title: row.title,
    content: row.content,
    username: row.username
  }));
}

export async function getNotesByUsername(username) {
  const result = await query(
    'SELECT * FROM notes WHERE username = $1 ORDER BY created_at DESC',
    [username]
  );
  return result.map(row => ({
    id: row.id,
    title: row.title,
    content: row.content,
    username: row.username
  }));
}

export async function createNote(noteData) {
  const { id, title, content, username } = noteData;
  const result = await query(
    `INSERT INTO notes (id, title, content, username, created_at, updated_at)
     VALUES ($1, $2, $3, $4, NOW(), NOW())
     RETURNING *`,
    [id, title, content || null, username]
  );
  return {
    id: result[0].id,
    title: result[0].title,
    content: result[0].content,
    username: result[0].username
  };
}

export async function updateNote(id, noteData) {
  const { title, content } = noteData;
  const result = await query(
    `UPDATE notes 
     SET title = $1, content = $2, updated_at = NOW()
     WHERE id = $3
     RETURNING *`,
    [title, content || null, id]
  );
  return {
    id: result[0].id,
    title: result[0].title,
    content: result[0].content,
    username: result[0].username
  };
}

export async function deleteNote(id) {
  await query('DELETE FROM notes WHERE id = $1', [id]);
}

// =====================================================
// NOTIFICATIONS
// =====================================================

export async function getAllNotifications(userId = null) {
  const sql = userId
    ? 'SELECT * FROM notifications WHERE user_id = $1 OR user_id IS NULL ORDER BY timestamp DESC'
    : 'SELECT * FROM notifications ORDER BY timestamp DESC';
  
  const result = userId 
    ? await query(sql, [userId])
    : await query(sql);
    
  return result.map(row => ({
    id: row.id,
    message: row.message,
    type: row.type,
    timestamp: row.timestamp,
    read: row.read,
    userId: row.user_id
  }));
}

export async function createNotification(notificationData) {
  const { id, message, type, timestamp, read, userId } = notificationData;
  const result = await query(
    `INSERT INTO notifications (id, message, type, timestamp, read, user_id, created_at)
     VALUES ($1, $2, $3, $4, $5, $6, NOW())
     RETURNING *`,
    [id, message, type, timestamp, read || false, userId || null]
  );
  return {
    id: result[0].id,
    message: result[0].message,
    type: result[0].type,
    timestamp: result[0].timestamp,
    read: result[0].read,
    userId: result[0].user_id
  };
}

export async function markNotificationAsRead(id) {
  const result = await query(
    'UPDATE notifications SET read = true WHERE id = $1 RETURNING *',
    [id]
  );
  return result[0];
}

export async function deleteNotification(id) {
  await query('DELETE FROM notifications WHERE id = $1', [id]);
}

export async function deleteAllNotifications(userId = null) {
  if (userId) {
    await query('DELETE FROM notifications WHERE user_id = $1 OR user_id IS NULL', [userId]);
  } else {
    await query('DELETE FROM notifications');
  }
}
