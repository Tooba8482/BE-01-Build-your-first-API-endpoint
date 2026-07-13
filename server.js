// Import the Express framework
const express = require('express');

// Create an Express application
const app = express();

// Define the port number
const PORT = 3000;

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'Setting up a little backend server'
    });
});

// About endpoint
app.get('/about', (req, res) => {
    res.json({
        name: 'Tooba Tariq',
        course: 'Software Engineering',
        assignment: 'Backend JSON Server'
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});