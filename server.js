const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static files from this folder (index.html, etc.)
app.use(express.static(path.join(__dirname)));

// Fallback: always serve index.html for any route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, () => {
  console.log(`EcoCash loans running on port ${PORT}`);
});
