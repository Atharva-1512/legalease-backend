const express = require('express');
const fs = require('fs');
const router = express.Router();
const ipcData = require('../data/ipc.json');

// GET /ipc - Returns the full list of IPC sections
router.get('/', (req, res) => {
    res.json({
        status: "success",
        data: ipcData
    });
});

// GET /search - Searches IPC sections based on query parameter
router.get('/search', (req, res) => {
    const query = req.query.q.toLowerCase();
    const results = ipcData.filter(section => 
        section.title.toLowerCase().includes(query) || 
        section.description.toLowerCase().includes(query)
    );

    res.json({
        status: "success",
        data: results
    });
});

module.exports = router;
