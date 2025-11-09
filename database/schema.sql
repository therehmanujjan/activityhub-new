-- =====================================================
-- EMLL ActivityHub Pro - Database Schema
-- Database: Neon DB (Serverless PostgreSQL)
-- Created: 2025-11-07
-- Optimized for Neon's serverless architecture
-- =====================================================

-- Drop existing tables if they exist
DROP TABLE IF EXISTS board_cards CASCADE;
DROP TABLE IF EXISTS board_columns CASCADE;
DROP TABLE IF EXISTS boards CASCADE;
DROP TABLE IF EXISTS project_team_members CASCADE;
DROP TABLE IF EXISTS projects CASCADE;
DROP TABLE IF EXISTS notes CASCADE;
DROP TABLE IF EXISTS notifications CASCADE;
DROP TABLE IF EXISTS events CASCADE;
DROP TABLE IF EXISTS activities CASCADE;
DROP TABLE IF EXISTS users CASCADE;

-- Enable UUID extension for better ID generation (Neon supports this)
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- =====================================================
-- USERS TABLE
-- =====================================================
CREATE TABLE users (
    id VARCHAR(50) PRIMARY KEY,
    username VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL, -- In production, use bcrypt hashed passwords
    full_name VARCHAR(255) NOT NULL,
    role VARCHAR(50) NOT NULL CHECK (role IN ('admin', 'client', 'vendor', 'team_member')),
    department VARCHAR(100),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_role ON users(role);

-- =====================================================
-- ACTIVITIES TABLE
-- =====================================================
CREATE TABLE activities (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(500) NOT NULL,
    location VARCHAR(255),
    datetime TIMESTAMPTZ NOT NULL,
    created_by VARCHAR(255) NOT NULL,
    username VARCHAR(100) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    FOREIGN KEY (username) REFERENCES users(username) ON DELETE CASCADE
);

CREATE INDEX idx_activities_datetime ON activities(datetime);
CREATE INDEX idx_activities_username ON activities(username);
CREATE INDEX idx_activities_location ON activities(location);

-- =====================================================
-- EVENTS (CALENDAR) TABLE
-- =====================================================
CREATE TABLE events (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(500) NOT NULL,
    datetime TIMESTAMPTZ NOT NULL,
    location VARCHAR(255),
    username VARCHAR(100) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    FOREIGN KEY (username) REFERENCES users(username) ON DELETE CASCADE
);

CREATE INDEX idx_events_datetime ON events(datetime);
CREATE INDEX idx_events_username ON events(username);

-- =====================================================
-- PROJECTS TABLE
-- =====================================================
CREATE TABLE projects (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    status VARCHAR(50) NOT NULL CHECK (status IN ('pending', 'planning', 'in_progress', 'completed', 'on_hold')),
    client VARCHAR(255) NOT NULL,
    start_date DATE,
    end_date DATE,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_projects_status ON projects(status);
CREATE INDEX idx_projects_client ON projects(client);

-- =====================================================
-- PROJECT TEAM MEMBERS (Many-to-Many)
-- =====================================================
CREATE TABLE project_team_members (
    id SERIAL PRIMARY KEY,
    project_id VARCHAR(50) NOT NULL,
    username VARCHAR(100) NOT NULL,
    team_member_name VARCHAR(255) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(), -- Use TIMESTAMPTZ for timezone awareness
    FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE,
    FOREIGN KEY (username) REFERENCES users(username) ON DELETE CASCADE,
    UNIQUE(project_id, username)
);

CREATE INDEX idx_project_team_project ON project_team_members(project_id);
CREATE INDEX idx_project_team_username ON project_team_members(username);

-- =====================================================
-- BOARDS TABLE (Kanban Boards)
-- =====================================================
CREATE TABLE boards (
    id VARCHAR(50) PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- =====================================================
-- BOARD COLUMNS TABLE
-- =====================================================
CREATE TABLE board_columns (
    id VARCHAR(50) PRIMARY KEY,
    board_id VARCHAR(50) NOT NULL,
    name VARCHAR(100) NOT NULL,
    position INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    FOREIGN KEY (board_id) REFERENCES boards(id) ON DELETE CASCADE
);

CREATE INDEX idx_board_columns_board ON board_columns(board_id);

-- =====================================================
-- BOARD CARDS TABLE
-- =====================================================
CREATE TABLE board_cards (
    id VARCHAR(50) PRIMARY KEY,
    column_id VARCHAR(50) NOT NULL,
    title VARCHAR(500) NOT NULL,
    description TEXT,
    assignee VARCHAR(255),
    priority VARCHAR(20) CHECK (priority IN ('low', 'medium', 'high')),
    position INT NOT NULL DEFAULT 0,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    FOREIGN KEY (column_id) REFERENCES board_columns(id) ON DELETE CASCADE
);

CREATE INDEX idx_board_cards_column ON board_cards(column_id);
CREATE INDEX idx_board_cards_assignee ON board_cards(assignee);

-- =====================================================
-- NOTIFICATIONS TABLE
-- =====================================================
CREATE TABLE notifications (
    id VARCHAR(50) PRIMARY KEY,
    message TEXT NOT NULL,
    type VARCHAR(50) NOT NULL CHECK (type IN ('info', 'success', 'warning', 'error')),
    timestamp TIMESTAMPTZ NOT NULL,
    read BOOLEAN DEFAULT FALSE,
    user_id VARCHAR(50),
    created_at TIMESTAMPTZ DEFAULT NOW(),
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

CREATE INDEX idx_notifications_user ON notifications(user_id);
CREATE INDEX idx_notifications_read ON notifications(read);
CREATE INDEX idx_notifications_timestamp ON notifications(timestamp);

-- =====================================================
-- NOTES TABLE
-- =====================================================
CREATE TABLE notes (
    id VARCHAR(50) PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    content TEXT,
    username VARCHAR(100) NOT NULL,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW(),
    FOREIGN KEY (username) REFERENCES users(username) ON DELETE CASCADE
);

CREATE INDEX idx_notes_username ON notes(username);

-- =====================================================
-- END OF SCHEMA
-- =====================================================
