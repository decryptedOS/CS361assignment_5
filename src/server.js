const express = require('express');
const path = require('path');
const https = require('https');
const { WORD_LIST } = require('./dictionaries/words');

const app = express();
const PORT = process.env.PORT || 8853;

const validationCache = new Map();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(path.join(__dirname, 'assets')));

app.use(express.json());

app.get('/', (req, res) => {
  res.render('index', {
    title: 'Word Bomb Game'
  });
});

function validateWordWithExternalAPI(word) {
  return new Promise((resolve) => {
    const cacheKey = word.toLowerCase();
    if (validationCache.has(cacheKey)) {
      resolve(validationCache.get(cacheKey));
      return;
    }

    const url = `https://api.dictionaryapi.dev/api/v2/entries/en/${cacheKey}`;
    
    https.get(url, (response) => {
      response.resume();
      
      response.on('end', () => {
        try {
          const result = {
            valid: response.statusCode === 200,
            word: word.toUpperCase(),
            reason: response.statusCode === 200 ? null : 'Word not found in dictionary'
          };
          
          validationCache.set(cacheKey, result);
          resolve(result);
        } catch (error) {
          resolve({
            valid: false,
            word: word.toUpperCase(),
            reason: 'Error validating word'
          });
        }
      });
    }).on('error', (error) => {
      console.error('Dictionary API error:', error);
      resolve({
        valid: false,
        word: word.toUpperCase(),
        reason: 'Dictionary service unavailable. Please try again.'
      });
    });
  });
}

app.post('/api/validate-word', async (req, res) => {
  const { word } = req.body;
  
  if (!word || typeof word !== 'string') {
    return res.status(400).json({ error: 'Invalid word' });
  }
  
  const upperWord = word.toUpperCase().trim();
  
  if (upperWord.length !== 5) {
    return res.status(400).json({ 
      valid: false, 
      reason: 'Word must be exactly 5 letters'
    });
  }
  
  const result = await validateWordWithExternalAPI(upperWord);
  res.json(result);
});

app.get('/api/random-word', (req, res) => {
  const randomWord = WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)];
  res.json({ word: randomWord });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
