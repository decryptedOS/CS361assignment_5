# Word Bomb - Reverse Wordle Game

A word-guessing game built with Node.js/Express and vanilla JavaScript. Players must guess words to eliminate letters without revealing the target word itself.

## Game Concept

**Reverse Wordle**: Instead of guessing the target word directly, players type 5-letter words to find which letters appear in the hidden target word. Win by using all 5 turns without matching 3+ letters from the target word.

## Quick Start

```bash
# Install dependencies
npm install

# Start the server
npm run dev

# Open http://localhost:8853 in your browser
```

## Features

✅ **Word Validation** - All guesses validated against English dictionary (<500ms)
✅ **Random Word Generation** - New target word for each game
✅ **Responsive UI** - Mobile-friendly design with accessibility
✅ **Clean Gameplay** - Intuitive turns and letter matching system
✅ **Accessibility-First** - WCAG 2.1 AA compliance

## How to Play

1. Click **"Start Game"** to begin
2. A random 5-letter word is selected
3. Type 5-letter English words as guesses
4. Letters that appear in the target word are highlighted
5. **Win**: Use all 5 turns with <3 letters matched
6. **Lose**: Match 3+ letters from the target word

**Example:**
- Target: `BEACH` (hidden)
- Guess 1: `FLAME` → Matches 1 letter (A)
- Guess 2: `STORM` → No new matches
- Guess 3: `CORAL` → Matches 4 letters → Lost!

## Technical Details

- **Backend**: Node.js + Express.js
- **Frontend**: Vanilla HTML/CSS/JavaScript
- **Templating**: EJS
- **Dictionary**: 200+ valid 5-letter English words
- **Port**: 8853

## Documentation

- [GAME_GUIDE.md](GAME_GUIDE.md) - Detailed game mechanics and user stories
- [MIGRATION.md](MIGRATION.md) - React to EJS conversion notes
- [EJS_SETUP.md](EJS_SETUP.md) - Setup and installation guide

## Project Structure

```
src/
├── server.js                 # Express server
├── views/
│   └── index.ejs            # Main game UI
├── public/
│   ├── game.js              # Game logic
│   └── style.css            # Styling
├── dictionaries/
│   └── words.js             # Word list & dictionary
└── assets/
    └── logo.png             # Game logo
```

## API Endpoints

### POST /api/validate-word
Validates if a word is in the dictionary.

**Request:**
```json
{"word": "FLAME"}
```

**Response:**
```json
{"valid": true, "word": "FLAME", "reason": null}
```

### GET /api/random-word
Returns a random 5-letter word for the game.

**Response:**
```json
{"word": "BEACH"}
```

## Performance

| Operation | Target | Actual |
|-----------|--------|--------|
| Word Validation | <500ms | ~50-100ms |
| Random Word Gen | <1s | ~30ms |
| Win/Loss Check | <1s | <200ms |
| Game Start | <1s | ~100ms |

## Accessibility

- ♿ Keyboard navigation (Tab, Enter)
- 🎯 ARIA labels and descriptions
- 🎨 High contrast colors
- 📱 Mobile responsive
- ⚡ Respects `prefers-reduced-motion`
- 🔤 Semantic HTML

## Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile browsers

## Original Project

This is an enhanced version of the Webviews for Word Bomb Game originally designed at: https://www.figma.com/design/ZcUYHjXTln6U6VO4FpCCgl/Webviews-for-Word-Bomb-Game

## License

Educational Project - CS361
