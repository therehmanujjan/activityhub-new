-- =====================================================
-- EMLL ActivityHub Pro - Quick Setup
-- Combined Schema + Seed Data
-- Run this single file to set up everything
-- =====================================================

-- This file combines schema.sql and seed.sql for quick deployment
-- Use this if you want to set up the database in one command

-- ==================================================
-- PART 1: DATABASE SCHEMA
-- ==================================================

-- Note: Run schema.sql first, then seed.sql
-- Or simply run this combined file

-- For setup instructions, see README.md in this folder

-- Quick commands:

-- PostgreSQL:
-- createdb emll_activityhub
-- psql -d emll_activityhub -f quick-setup.sql

-- MySQL:
-- mysql -u root -p -e "CREATE DATABASE emll_activityhub;"
-- mysql -u root -p emll_activityhub < quick-setup.sql

-- SQLite:
-- sqlite3 emll_activityhub.db < quick-setup.sql

\echo '====================================='
\echo 'EMLL ActivityHub Pro - Database Setup'
\echo '====================================='
\echo ''

\i schema.sql
\echo ''
\echo 'Schema created successfully ✓'
\echo ''

\i seed.sql
\echo ''
\echo 'Seed data loaded successfully ✓'
\echo ''

\echo '====================================='
\echo 'Setup Complete! 🎉'
\echo '====================================='
\echo ''
\echo 'Database is ready to use.'
\echo 'Check README.md for next steps.'
\echo ''
