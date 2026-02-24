const gameState = {
  currentView: 'welcome',
  targetWord: '',
  revealedLetters: [],
  guessedWords: [],
  matchedLetters: new Set(),
  matchedCount: 0,
  turnsRemaining: 5,
  gameOver: false,
  gameWon: false,
  validatingWord: false,

  async startGame() {
    try {
      const response = await fetch('/api/random-word');
      const data = await response.json();
      
      this.targetWord = data.word.toUpperCase();
      this.revealedLetters = [false, false, false, false, false];
      this.guessedWords = [];
      this.matchedLetters = new Set();
      this.matchedCount = 0;
      this.turnsRemaining = 5;
      this.gameOver = false;
      this.gameWon = false;
      
      this.showScreen('play');
      this.updateDisplay();
      
      setTimeout(() => {
        const input = document.getElementById('word-input');
        if (input) input.focus();
      }, 100);
    } catch (error) {
      console.error('Error starting game:', error);
      this.showMessage('error', 'Failed to start game. Please try again.');
    }
  },

  showScreen(screenName) {
    document.querySelectorAll('.screen').forEach(screen => {
      screen.classList.remove('active');
    });

    const screenId = screenName + '-screen';
    const screen = document.getElementById(screenId);
    if (screen) {
      screen.classList.add('active');
    }

    this.currentView = screenName;

    this.clearMessages();
  },

  showMessage(type, message) {
    const messageEl = document.getElementById(`${type}-message`);
    if (messageEl) {
      messageEl.textContent = message;
      messageEl.classList.add('show');
      
      setTimeout(() => {
        messageEl.classList.remove('show');
      }, 3000);
    }
  },

  clearMessages() {
    document.querySelectorAll('.message').forEach(el => {
      el.classList.remove('show');
    });
  },

  async submitWord() {
    if (this.gameOver || this.validatingWord) return;

    const input = document.getElementById('word-input');
    const word = input.value.trim().toUpperCase();

    input.value = '';

    if (!word) {
      this.showMessage('error', 'Please enter a word');
      return;
    }

    if (word.length !== 5) {
      this.showMessage('error', 'Word must be exactly 5 letters');
      return;
    }

    if (this.guessedWords.includes(word)) {
      this.showMessage('error', 'You already guessed that word');
      input.focus();
      return;
    }

    this.validatingWord = true;
    
    try {
      const response = await fetch('/api/validate-word', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ word })
      });

      const data = await response.json();

      this.validatingWord = false;

      if (!data.valid) {
        this.showMessage('error', `"${word}" is not in our dictionary`);
        input.focus();
        return;
      }

      this.processWord(word);
      input.focus();
    } catch (error) {
      this.validatingWord = false;
      console.error('Error validating word:', error);
      this.showMessage('error', 'Error validating word. Please try again.');
      input.focus();
    }
  },

  processWord(word) {
    this.guessedWords.push(word);
    this.turnsRemaining--;

    let newMatches = 0;
    
    for (let i = 0; i < word.length; i++) {
      const letter = word[i];
      
      if (this.targetWord[i] === letter) {
        this.revealedLetters[i] = true;
      }
    }
    
    for (let letter of word) {
      if (this.targetWord.includes(letter) && !this.matchedLetters.has(letter)) {
        this.matchedLetters.add(letter);
        newMatches++;
      }
    }

    this.matchedCount = this.matchedLetters.size;

    if (this.matchedCount >= 3) {
      this.endGame(false);
    } else if (this.turnsRemaining === 0) {
      this.endGame(true);
    } else {
      const matchMessage = newMatches > 0 
        ? `✓ Found ${newMatches} new letter${newMatches > 1 ? 's' : ''}!`
        : '○ No new matches';
      this.showMessage('success', matchMessage);
    }

    this.updateDisplay();
  },

  endGame(won) {
    this.gameOver = true;
    this.gameWon = won;
    
    setTimeout(() => {
      this.showResultScreen(won);
    }, 500);
  },

  showResultScreen(won) {
    this.showScreen('result');

    const icon = document.getElementById('result-icon');
    const title = document.getElementById('result-title');
    const message = document.getElementById('result-message');
    const word = document.getElementById('result-word');

    if (won) {
      icon.textContent = '🎉';
      title.textContent = 'You Won!';
      message.textContent = `You used all ${5 - this.turnsRemaining} turns and only matched ${this.matchedCount} letter${this.matchedCount !== 1 ? 's' : ''}.`;
    } else {
      icon.textContent = '💥';
      title.textContent = 'Game Over!';
      message.textContent = `You matched 3 letters from the target word. Better luck next time!`;
    }

    word.textContent = this.targetWord;
  },

  updateDisplay() {
    const wordDisplay = this.targetWord
      .split('')
      .map((letter, i) => {
        const isRevealed = this.revealedLetters[i];
        return isRevealed ? letter : '?';
      })
      .join(' ');
    
    const wordDisplayElement = document.getElementById('word-display');
    if (wordDisplayElement) {
      wordDisplayElement.textContent = wordDisplay;
    }

    document.getElementById('turns-left').textContent = this.turnsRemaining;
    document.getElementById('matched-count').textContent = this.matchedCount;

    this.updateGuessedList();
  },

  updateGuessedList() {
    const list = document.getElementById('guessed-list');
    
    if (this.guessedWords.length === 0) {
      list.innerHTML = '<p style="text-align: center; opacity: 0.6;">No guesses yet</p>';
      return;
    }

    const wordElements = this.guessedWords.map(w => {
      const hasMatch = Array.from(w).some(letter => this.matchedLetters.has(letter));
      const className = hasMatch ? 'guessed-word matched' : 'guessed-word';
      return `<span class="${className}" aria-label="${w}">${w}</span>`;
    }).join('');

    list.innerHTML = wordElements;
  }
};

document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('word-input');
  if (input) {
    input.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        gameState.submitWord();
      }
    });
  }
});
