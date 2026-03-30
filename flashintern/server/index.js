const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Serve static frontend files
app.use(express.static(path.join(__dirname, '../public')));

// Since this is currently a frontend-only focus, route everything to index.html if not found (basic SPA-like fallback, though it's multi-page)
app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'));
});

// Mock API endpoint to prevent 404s if frontend JS tries to fetch
app.get('/api/tasks', (req, res) => {
    res.json({ success: true, tasks: [] });
});

app.listen(PORT, () => {
    console.log(`FlashIntern Frontend Server is running!`);
    console.log(`View the site at: http://localhost:${PORT}`);
    console.log(`(Backend API routes will be implemented later)`);
});
