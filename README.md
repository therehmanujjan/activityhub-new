# EMLL App

A modern React application built with Next.js, featuring project management, activity tracking, and team collaboration tools. This application uses Next.js for the framework, Tailwind CSS for styling, and can be packaged as an Electron desktop application.

## ðŸš€ Quick Start

After cloning or pulling this repository, follow these steps to get started:

### Prerequisites

- **Node.js**: Version 20.x or higher recommended
- **pnpm**: This project uses pnpm as the package manager

If you don't have pnpm installed:
```bash
npm install -g pnpm
```

### Installation

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Set up environment variables (optional):**
   
   Create a `.env.local` file in the root directory if you need to configure database connections:
   ```bash
   cp .env.example .env.local  # If .env.example exists
   ```
   
   Or create `.env.local` manually with your configuration:
   ```
   DATABASE_URL=your_database_connection_string
   ```

3. **Start the development server:**
   ```bash
   pnpm run dev
   ```
   
   The application will be available at `http://localhost:3000`

### Alternative Start Scripts

If you encounter issues with Node.js versions, use the provided helper scripts:

**Windows PowerShell:**
```powershell
.\start-dev-server.ps1
```

**Windows Command Prompt:**
```cmd
start-dev.cmd
```

Or use the Node 20 specific scripts:
```bash
.\run-with-node20.ps1  # PowerShell
run-with-node20.cmd    # Command Prompt
```

## ðŸ“‹ Available Scripts

- `pnpm run dev` - Start the Next.js development server (port 3000)
- `pnpm run build` - Build the application for production
- `pnpm run start` - Start the production server
- `pnpm run lint` - Run ESLint to check code quality
- `pnpm run export` - Export static HTML files
- `pnpm run build:static` - Build and export static site
- `pnpm run dev:electron` - Run the application in Electron development mode
- `pnpm run dist` - Build Electron application for distribution

## ðŸ› ï¸ Tech Stack

**Core Framework:**
- **Next.js** (v15.0.3) - React framework with server-side rendering
- **React** (v19.1.1) - UI library
- **React DOM** (v19.1.1) - DOM renderer

**Styling:**
- **Tailwind CSS** (v4.1.14) - Utility-first CSS framework
- **PostCSS** - CSS transformation
- **Autoprefixer** - CSS vendor prefixing

**Icons & UI:**
- **Lucide React** (v0.544.0) - Modern icon library

**Database:**
- **@neondatabase/serverless** (v1.0.2) - Neon Postgres serverless driver

**Desktop Application:**
- **Electron** (v38.4.0) - Cross-platform desktop app framework
- **Electron Builder** (v24.13.3) - Build and packaging tool

**Development Tools:**
- **ESLint** - Code linting
- **TypeScript** - Type definitions
- **Vite** (Rolldown) - Fast build tool
- **Concurrently** - Run multiple commands
- **Wait-on** - Wait for resources to be available

## ðŸ“ Project Structure

```
emll-app/
â”œâ”€â”€ src/                      # Source code
â”‚   â”œâ”€â”€ components/          # React components
â”‚   â”‚   â””â”€â”€ Layout/         # Layout components (Header, Sidebar, etc.)
â”‚   â”œâ”€â”€ modules/            # Feature modules
â”‚   â”‚   â”œâ”€â”€ Dashboard.jsx   # Dashboard module
â”‚   â”‚   â”œâ”€â”€ Projects.jsx    # Projects module
â”‚   â”‚   â”œâ”€â”€ Activities.jsx  # Activities module
â”‚   â”‚   â”œâ”€â”€ Calendar.jsx    # Calendar module
â”‚   â”‚   â””â”€â”€ ...
â”‚   â”œâ”€â”€ assets/             # Static assets (images, fonts)
â”‚   â”œâ”€â”€ App.jsx             # Main app component
â”‚   â””â”€â”€ main.jsx            # Application entry point
â”œâ”€â”€ pages/                   # Next.js pages
â”‚   â”œâ”€â”€ _app.jsx            # Custom App component
â”‚   â””â”€â”€ index.jsx           # Home page
â”œâ”€â”€ electron/               # Electron main process files
â”‚   â”œâ”€â”€ main.js            # Electron main process
â”‚   â””â”€â”€ preload.js         # Electron preload script
â”œâ”€â”€ database/               # Database setup and documentation
â”‚   â”œâ”€â”€ schema.sql         # Database schema
â”‚   â”œâ”€â”€ seed.sql           # Seed data
â”‚   â””â”€â”€ README.md          # Database documentation
â”œâ”€â”€ lib/                    # Utility libraries
â”‚   â”œâ”€â”€ db-service.js      # Database service layer
â”‚   â”œâ”€â”€ neon-db.js         # Neon database connection
â”‚   â””â”€â”€ api-client.js      # API client utilities
â”œâ”€â”€ public/                 # Static public files
â””â”€â”€ release/               # Built Electron applications

##  Database Setup

This application supports Neon Postgres database integration. See the `database/` directory for setup instructions:

1. **Review database documentation:**
   - Check `database/START-HERE.md` for quick start
   - Check `database/README.md` for detailed setup

2. **Set up your database:**
   - For Neon Postgres: See `database/setup-neon.md`
   - For local Postgres: Run `.\database\setup-postgres.ps1`
   - For local MySQL: Run `.\database\setup-mysql.ps1`

##  Features

- **Dashboard**: Overview of projects, activities, and team metrics
- **Project Management**: Create and manage projects with detailed tracking
- **Activity Tracking**: Track activities with status, priority, and assignments
- **Calendar**: View and manage events and deadlines
- **Team Management**: Manage team members and permissions
- **Notes**: Create and organize notes
- **Analytics**: View insights and metrics
- **Admin Panel**: Administrative tools and settings

##  Configuration

### Tailwind CSS
Configuration is in `tailwind.config.cjs`. Customize colors, fonts, and other design tokens.

### Next.js
Configuration is in `next.config.mjs`. Modify build settings, environment variables, and more.

### ESLint
Linting rules are in `eslint.config.js`. Adjust to match your team's coding standards.

##  Building for Production

### Web Application
```bash
pnpm run build
pnpm run start
```

### Static Export
```bash
pnpm run build:static
```
Output will be in the `out/` directory.

### Electron Desktop App
```bash
pnpm run dist
```
Built applications will be in the `release/` directory.

##  Troubleshooting

### Port Already in Use
If port 3000 is already in use:
```powershell
# Find and kill the process using port 3000
Get-Process -Id (Get-NetTCPConnection -LocalPort 3000).OwningProcess | Stop-Process -Force
```

Or stop all Node processes:
```powershell
Get-Process | Where-Object {# EMLL App

A modern React application built with Next.js, featuring project management, activity tracking, and team collaboration tools. This application uses Next.js for the framework, Tailwind CSS for styling, and can be packaged as an Electron desktop application.

## ðŸš€ Quick Start

After cloning or pulling this repository, follow these steps to get started:

### Prerequisites

- **Node.js**: Version 20.x or higher recommended
- **pnpm**: This project uses pnpm as the package manager

If you don't have pnpm installed:
```bash
npm install -g pnpm
```

### Installation

1. **Install dependencies:**
   ```bash
   pnpm install
   ```

2. **Set up environment variables (optional):**
   
   Create a `.env.local` file in the root directory if you need to configure database connections:
   ```bash
   cp .env.example .env.local  # If .env.example exists
   ```
   
   Or create `.env.local` manually with your configuration:
   ```
   DATABASE_URL=your_database_connection_string
   ```

3. **Start the development server:**
   ```bash
   pnpm run dev
   ```
   
   The application will be available at `http://localhost:3000`

### Alternative Start Scripts

If you encounter issues with Node.js versions, use the provided helper scripts:

**Windows PowerShell:**
```powershell
.\start-dev-server.ps1
```

**Windows Command Prompt:**
```cmd
start-dev.cmd
```

Or use the Node 20 specific scripts:
```bash
.\run-with-node20.ps1  # PowerShell
run-with-node20.cmd    # Command Prompt
```

## ðŸ“‹ Available Scripts

- `pnpm run dev` - Start the Next.js development server (port 3000)
- `pnpm run build` - Build the application for production
- `pnpm run start` - Start the production server
- `pnpm run lint` - Run ESLint to check code quality
- `pnpm run export` - Export static HTML files
- `pnpm run build:static` - Build and export static site
- `pnpm run dev:electron` - Run the application in Electron development mode
- `pnpm run dist` - Build Electron application for distribution

## ðŸ› ï¸ Tech Stack

**Core Framework:**
- **Next.js** (v15.0.3) - React framework with server-side rendering
- **React** (v19.1.1) - UI library
- **React DOM** (v19.1.1) - DOM renderer

**Styling:**
- **Tailwind CSS** (v4.1.14) - Utility-first CSS framework
- **PostCSS** - CSS transformation
- **Autoprefixer** - CSS vendor prefixing

**Icons & UI:**
- **Lucide React** (v0.544.0) - Modern icon library

**Database:**
- **@neondatabase/serverless** (v1.0.2) - Neon Postgres serverless driver

**Desktop Application:**
- **Electron** (v38.4.0) - Cross-platform desktop app framework
- **Electron Builder** (v24.13.3) - Build and packaging tool

**Development Tools:**
- **ESLint** - Code linting
- **TypeScript** - Type definitions
- **Vite** (Rolldown) - Fast build tool
- **Concurrently** - Run multiple commands
- **Wait-on** - Wait for resources to be available

## ðŸ“ Project Structure

```
emll-app/
â”œâ”€â”€ src/                      # Source code
â”‚   â”œâ”€â”€ components/          # React components
â”‚   â”‚   â””â”€â”€ Layout/         # Layout components (Header, Sidebar, etc.)
â”‚   â”œâ”€â”€ modules/            # Feature modules
â”‚   â”‚   â”œâ”€â”€ Dashboard.jsx   # Dashboard module
â”‚   â”‚   â”œâ”€â”€ Projects.jsx    # Projects module
â”‚   â”‚   â”œâ”€â”€ Activities.jsx  # Activities module
â”‚   â”‚   â”œâ”€â”€ Calendar.jsx    # Calendar module
â”‚   â”‚   â””â”€â”€ ...
â”‚   â”œâ”€â”€ assets/             # Static assets (images, fonts)
â”‚   â”œâ”€â”€ App.jsx             # Main app component
â”‚   â””â”€â”€ main.jsx            # Application entry point
â”œâ”€â”€ pages/                   # Next.js pages
â”‚   â”œâ”€â”€ _app.jsx            # Custom App component
â”‚   â””â”€â”€ index.jsx           # Home page
â”œâ”€â”€ electron/               # Electron main process files
â”‚   â”œâ”€â”€ main.js            # Electron main process
â”‚   â””â”€â”€ preload.js         # Electron preload script
â”œâ”€â”€ database/               # Database setup and documentation
â”‚   â”œâ”€â”€ schema.sql         # Database schema
â”‚   â”œâ”€â”€ seed.sql           # Seed data
â”‚   â””â”€â”€ README.md          # Database documentation
â”œâ”€â”€ lib/                    # Utility libraries
â”‚   â”œâ”€â”€ db-service.js      # Database service layer
â”‚   â”œâ”€â”€ neon-db.js         # Neon database connection
â”‚   â””â”€â”€ api-client.js      # API client utilities
â”œâ”€â”€ public/                 # Static public files
â””â”€â”€ release/               # Built Electron applications

## Notes
- All current data (users, projects, activities, events) is hard-coded in `src/App.jsx`.
- No API calls (e.g., `fetch`, `axios`) are used.

## Problems and Diagnostics
- Service Unavailable: If you see a 503-style page or a blank screen, verify the dev server is running and browse `http://localhost:5174/`. Check the browser console and Network tab for blocked requests.
- External Fonts: The app no longer depends on Google Fonts. If a font request is blocked, remove external font links in `index.html` (already removed) and rely on Tailwindâ€™s system font stack.
- Diagnostics Panel: Use the â€œDiagnosticsâ€ button (bottom-right) in the app to view environment mode, online status, and counts for users, projects, activities, events, notifications, and notes.
- Local Storage: Activities and Events are persisted in `localStorage` under keys `ah_activities` and `ah_events`. Clear them if state appears inconsistent.
- Port Conflicts: Ensure no other process is using port `5174`. Restart the dev server if needed.
- Cache/Reload: Do a hard reload (`Cmd+Shift+R`) to clear cache if UI looks stale.
.ProcessName -like "*node*"} | Stop-Process -Force
```

### Module Not Found Errors
Clear cache and reinstall:
```bash
Remove-Item -Recurse -Force node_modules
Remove-Item pnpm-lock.yaml
pnpm install
```

### Development Server Issues
1. Verify Node.js version: `node --version` (should be 20.x or higher)
2. Use the provided startup scripts for version compatibility
3. Check terminal output for error messages

### Database Connection Issues
1. Verify `.env.local` has correct `DATABASE_URL`
2. Check database server is running (if local)
3. Review `database/README.md` for troubleshooting

### Diagnostics Panel
- Look for "Diagnostics" button (bottom-right of app)
- View environment mode, online status, and data counts
- Check localStorage keys: `ah_activities`, `ah_events`

### Clear Browser Cache
If UI looks stale: `Ctrl + Shift + R` (Windows/Linux) or `Cmd + Shift + R` (Mac)

### Clear Local Storage
In browser console:
```javascript
localStorage.clear(); // Then refresh
```

##  Notes

- Demo data (users, projects, activities, events) is in `src/App.jsx`
- Activities/Events persist in localStorage (`ah_activities`, `ah_events`)
- App uses Tailwind's system font stack (no Google Fonts)

##  Additional Documentation

- `ARCHITECTURE.md` - Application architecture
- `DATABASE_INTEGRATION.md` - Database integration guide
- `INTEGRATION_COMPLETE.md` - Integration checklist
- `MIGRATION_SUMMARY.md` - Database migration notes
- `QUICK_START.md` - Quick start guide
- `database/START-HERE.md` - Database quick start
- `database/NEON-QUICK-REFERENCE.md` - Neon reference

##  Contributing

1. Create feature branch: `git checkout -b feature/your-feature`
2. Make changes and test: `pnpm run lint` and `pnpm run build`
3. Commit with descriptive messages
4. Push and create pull request

##  License

[Add your license information here]

##  Support

For issues or questions:
- Check documentation in `database/` and root directories
- Review browser console for errors
- Check terminal output for server errors
- Use Diagnostics panel in application
