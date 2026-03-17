// app.js
const express = require('express');
const app = express();
const port = 3000;

// Middleware
app.use(express.json());

// Routes
app.get('/', (req, res) => {
  res.send('Hello from 20patarli server! 🚀');
});

app.get('/api/test', (req, res) => {
  res.json({ message: 'Working', timestamp: new Date(), secret: 'patarli2026' });
});

app.listen(port, () => {
  console.log(`Server running → http://localhost:${port}`);
});