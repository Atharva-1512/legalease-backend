const express = require('express');
const fs = require('fs');
const router = express.Router();
const queriesFilePath = '../data/queries.json';

// POST /submit-query - Submits a user query
router.post('/submit-query', (req, res) => {
    const { name, email, query } = req.body;

    if (!name || !email || !query) {
        return res.status(400).json({
            status: "error",
            message: "Name, email, and query are required."
        });
    }

    const newQuery = { name, email, query };
    
    fs.readFile(queriesFilePath, 'utf8', (err, data) => {
        if (err) {
            return res.status(500).json({
                status: "error",
                message: "Could not read queries file."
            });
        }

        const queries = JSON.parse(data);
        queries.push(newQuery);

        fs.writeFile(queriesFilePath, JSON.stringify(queries, null, 2), (err) => {
            if (err) {
                return res.status(500).json({
                    status: "error",
                    message: "Could not save query."
                });
            }

            res.json({
                status: "success",
                message: "Query submitted successfully."
            });
        });
    });
});

module.exports = router;
