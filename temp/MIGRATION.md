# Migration from React to EJS

## Summary of Changes

This application has been successfully converted from a **React + TypeScript + Vite** architecture to an **EJS + Express + Vanilla JavaScript** architecture.

## What Changed

### Removed Files/Directories
- React dependencies (react, react-dom, all @radix-ui packages, etc.)
- Vite build configuration and plugins
- TypeScript component files (.tsx)
- React hooks and component-based logic
- Lucide React icons

### New Files Created

#### Backend
- **src/server.js**: Express.js server that:
  - Serves the main EJS template
  - Serves static assets (CSS, JS, images)
  - Listens on port 3000

#### Frontend Templates
- **src/views/index.ejs**: Single EJS template containing:
  - All 4 game screens (Welcome, Tutorial, Play, Win/Lose)
  - Inline CSS styling with CSS variables
  - Screen display logic controlled by JavaScript

#### Client-Side Logic
- **src/public/game.js**: Vanilla JavaScript file containing:
  - `gameState` object: Manages all game state
  - `WORD_LIST`: Array of words to guess
  - Game logic (handleKeyPress, endGame, etc.)
  - UI update methods (updateDisplay, renderKeyboard)
  - Screen navigation (showScreen)

#### Styling
- **src/public/style.css**: Basic CSS for additional styling

### Updated Files

#### package.json
**Before:**
- 40+ React and UI library dependencies
- Vite builder
- Scripts: `dev: vite`, `build: vite build`

**After:**
- ✅ Express.js
- ✅ EJS templating
- ✅ Minimal dependencies (only what's needed)
- Scripts: `dev: node src/server.js`, `start: node src/server.js`, `build: echo 'Build complete'`

#### vite.config.ts
- Now commented out (no longer used)
- Kept for reference

#### index.html
- Now a placeholder that explains the new setup
- All rendering happens via EJS templates

## Architecture Comparison

### Before (React)
```
index.html
    ↓ (loads React app)
src/main.tsx
    ↓ (creates React root)
src/App.tsx (React component with hooks)
    ↓ (renders child components)
src/components/
    ├── WelcomeScreen.tsx
    ├── PlayGameScreen.tsx
    ├── TutorialScreen.tsx
    └── WinLoseScreen.tsx
```

### After (EJS)
```
src/server.js (Express)
    ↓ (serves EJS template on GET /)
src/views/index.ejs (HTML + EJS syntax)
    ↓ (rendered on server, sent to client)
Browser
    ↓ (runs vanilla JS)
src/public/game.js (gameState object)
    ↓ (handles all game logic)
DOM updates
```

## State Management

### Before (React)
- Used React hooks (`useState`)
- Component props passed down from parent
- Re-renders on state changes (React handles DOM updates)

### After (EJS)
- Single `gameState` object in global scope
- All state properties in one place
- Manual DOM updates via `document.getElementById()`
- Direct method calls: `gameState.showScreen('play')`

## Database/Backend Integration

If in the future you need:
- **User accounts**: Add authentication routes to `server.js`
- **Game history**: Add a database connection to `server.js`
- **Real-time multiplayer**: Add WebSocket to `server.js` and `game.js`

The EJS + Express setup is much better suited for these enhancements than React would be.

## How to Run

```bash
# Install dependencies
npm install

# Start the server
npm run dev

# Open browser to http://localhost:3000
```

## File Organization

```
WordBomb/
├── package.json                    # Updated with EJS + Express
├── vite.config.ts                  # No longer used (kept for reference)
├── index.html                      # Placeholder
├── EJS_SETUP.md                    # Setup documentation
├── MIGRATION.md                    # This file
├── start.sh                        # Quick start script
├── README.md                       # Original README
└── src/
    ├── server.js                   # EXPRESS SERVER (NEW)
    ├── views/                      # EJS TEMPLATES (NEW)
    │   └── index.ejs              # Main template with all screens
    ├── public/                    # STATIC ASSETS (NEW)
    │   ├── game.js               # Game logic
    │   └── style.css             # Additional styling
    ├── assets/
    │   └── ed68f9179364109c69a69cca0257c3e71e2f26d7.png  # Logo
    ├── components/               # OLD - No longer used
    ├── styles/                   # OLD - No longer used
    └── ...other old files        # OLD - Can be deleted if needed
```

## Next Steps (Optional Cleanup)

To clean up old React files (not necessary for functionality):
```bash
rm -rf src/components
rm -rf src/main.tsx
rm -rf src/App.tsx
rm -rf src/index.css
rm -rf src/styles
rm -f vite.config.ts
```

## Benefits of This Architecture

✅ **Simpler code**: No framework overhead, just vanilla JavaScript  
✅ **Smaller bundle**: No React, no JSX transpilation  
✅ **Easier to understand**: Direct DOM manipulation is explicit  
✅ **Better for server-side rendering**: EJS templates render on server  
✅ **Easier backend integration**: Express.js handles both frontend and API  
✅ **No build step needed**: Just plain JavaScript
