# Word Bomb Game - EJS Version

This project has been converted from React to use EJS (Embedded JavaScript) templating with Express.js.

## Project Structure

```
src/
├── server.js           # Express server configuration
├── views/
│   └── index.ejs       # Main EJS template with all screens
├── public/
│   ├── game.js         # Game logic and state management
│   └── style.css       # Additional CSS styling
└── assets/
    └── logo.png        # Game logo
```

## Installation & Running

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to:
```
http://localhost:3000
```

## Game Features

- **Welcome Screen**: Start the game or learn how to play
- **Tutorial Screen**: Learn the game rules
- **Play Screen**: Main game interface with word guessing
- **Win/Lose Screen**: Shows results and streak counter

## How to Play

1. Guess letters one at a time
2. **Safe Guesses** (Green): Letters NOT in the word
3. **Danger Guesses** (Red): Letters IN the word
4. **Win**: Get 15 safe guesses before 3 wrong guesses
5. **Lose**: Get 3 wrong guesses

## Architecture

The application uses:
- **Express.js**: Web server framework
- **EJS**: Server-side templating
- **Vanilla JavaScript**: All client-side logic and state management
- **CSS**: Custom styling with CSS variables for theming

State management is handled entirely in the client-side `gameState` object, no frontend framework dependencies needed!

## Colors

The game uses the following color scheme:
- **Ink Black**: `#04080f`
- **Glaucous**: `#507dbc`
- **Powder Blue**: `#a1c6ea`
- **Pale Sky**: `#bbd1ea`
- **Alabaster Grey**: `#dae3e5`
