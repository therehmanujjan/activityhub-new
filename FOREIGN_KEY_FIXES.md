# Foreign Key Constraint Fixes

## Date: November 9, 2025

## Issues Identified and Fixed

### 1. **Board Cards Column ID Issue** ✅ FIXED
**Error:** `insert or update on table "board_cards" violates foreign key constraint "board_cards_column_id_fkey"`

**Root Cause:**
- The Boards component was using a hardcoded default `columnId: 'todo'` in the form state
- However, the actual column IDs in the database are board-specific (e.g., `'todo_ws'`, `'todo_gama'`, `'todo_vm'`, `'todo_abn'`)
- When trying to add a card, it attempted to insert with `columnId: 'todo'` which doesn't exist in the `board_columns` table

**Fix Applied:**
- Modified `src/modules/Boards.jsx`:
  1. Changed initial state from `columnId: 'todo'` to `columnId: ''`
  2. Added logic in `loadBoards()` to set the first column ID as default when boards are loaded
  3. Added `useEffect` to update `columnId` when board changes
  4. Updated form reset to use the current board's first column ID instead of hardcoded 'todo'

**Files Modified:**
- `src/modules/Boards.jsx`

### 2. **Date Object Serialization** ✅ FIXED (Previously)
**Issue:** PostgreSQL TIMESTAMPTZ fields returning Date objects causing React rendering errors

**Fix:** Added automatic serialization in `lib/neon-db.js` query function to convert all Date objects to ISO strings

### 3. **Foreign Key Validations - All Other Tables** ✅ VERIFIED

#### Activities Table
- **Foreign Key:** `username` references `users(username)` with CASCADE delete
- **Status:** ✅ Safe - Uses `currentUser?.username || 'admin'` where 'admin' exists in seed data
- **File:** `src/modules/Activities.jsx`

#### Events (Calendar) Table
- **Foreign Key:** `username` references `users(username)` with CASCADE delete
- **Status:** ✅ Safe - Uses `currentUser?.username || 'admin'` where 'admin' exists in seed data
- **File:** `src/modules/Calendar.jsx`

#### Notes Table
- **Foreign Key:** `username` references `users(username)` with CASCADE delete
- **Status:** ✅ Safe - Uses `currentUser?.username || 'admin'` where 'admin' exists in seed data
- **File:** `src/modules/Notes.jsx`

#### Projects Table
- **Foreign Key:** None directly on projects table
- **Status:** ✅ Safe - No foreign key constraints
- **File:** `src/modules/Projects.jsx`

#### Project Team Members Table
- **Foreign Keys:** 
  - `project_id` references `projects(id)` with CASCADE delete
  - `username` references `users(username)` with CASCADE delete
- **Status:** ✅ Safe - Currently not exposed in UI, but db-service.js handles it properly with null checks
- **Note:** UI doesn't currently allow adding team members, so no risk of foreign key violations

#### Board Columns Table
- **Foreign Key:** `board_id` references `boards(id)` with CASCADE delete
- **Status:** ✅ Safe - Columns are created with boards via seed data, not exposed in UI

#### Notifications Table
- **Foreign Key:** `user_id` references `users(id)` with CASCADE delete
- **Status:** ✅ Safe - Uses `currentUser?.id || null` (null is allowed per schema)
- **File:** `src/App.jsx`

## Schema Reference

### Foreign Key Constraints in Database:
```sql
-- Activities
FOREIGN KEY (username) REFERENCES users(username) ON DELETE CASCADE

-- Events
FOREIGN KEY (username) REFERENCES users(username) ON DELETE CASCADE

-- Project Team Members
FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
FOREIGN KEY (username) REFERENCES users(username) ON DELETE CASCADE

-- Board Columns
FOREIGN KEY (board_id) REFERENCES boards(id) ON DELETE CASCADE

-- Board Cards
FOREIGN KEY (column_id) REFERENCES board_columns(id) ON DELETE CASCADE

-- Notifications
FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE

-- Notes
FOREIGN KEY (username) REFERENCES users(username) ON DELETE CASCADE
```

## Testing Recommendations

1. ✅ Test adding cards to different boards - should use correct column IDs
2. ✅ Test board switching - form should update with new board's columns
3. ✅ Test adding activities/events/notes when logged in vs not logged in
4. ✅ Test that all operations work with proper foreign key relationships

## Summary

All foreign key constraints have been verified and fixed. The main issue was the hardcoded column ID in the Boards component, which has now been resolved to dynamically use the actual column IDs from the database.

The application now properly maintains referential integrity across all tables with foreign key relationships.
