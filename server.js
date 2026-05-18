const express = require('express');
const routes = require('./routes');

const app = express();
const PORT = 3000;

// Middleware
app.use(express.json());

// Routes
app.use('/api', routes);

// Home route
app.get('/', (req, res) => {
  res.json({ message: 'Node.js MySQL API is running!' });
});

// Error handling
app.use((err, req, res, next) => {
  res.status(500).json({ error: err.message });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});