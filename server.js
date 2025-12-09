// server.js
const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Parse JSON and urlencoded data
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Serve index.html directly from root
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Calculator REST API (if you want to use server-based calculation)
app.post('/calc', (req, res) => {
  const { a, b, op } = req.body;

  const x = parseFloat(a);
  const y = parseFloat(b);

  if (Number.isNaN(x) || Number.isNaN(y)) {
    return res.status(400).json({ error: 'Invalid numbers' });
  }

  let result;

  switch (op) {
    case 'add': result = x + y; break;
    case 'sub': result = x - y; break;
    case 'mul': result = x * y; break;
    case 'div':
      if (y === 0) return res.status(400).json({ error: 'Division by zero' });
      result = x / y;
      break;
    default:
      return res.status(400).json({ error: 'Invalid operation' });
  }

  res.json({ result });
});

// Catch-all: send index.html for any unknown route
app.use((req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

// Start server
app.listen(PORT, () => {
  console.log(`App running at http://localhost:${PORT}`);
});
