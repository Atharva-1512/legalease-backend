const express = require('express');
const cors = require('cors');
const ipcRoutes = require('./routes/ipcRoutes');
const queryRoutes = require('./routes/queryRoutes');
const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/ipc', ipcRoutes);
app.use('/queries', queryRoutes);

// Error handling for invalid requests
app.use((req, res) => {
    res.status(404).json({
        status: "error",
        message: "Not Found"
    });
});

// Start the server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
