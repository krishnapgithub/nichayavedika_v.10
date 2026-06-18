import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

// Load environmental variables securely from an external config file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Essential Global Middleware
app.use(cors());
app.use(express.json()); // Parses incoming json requests smoothly

// Base Test API Route
app.get('/api/health', (req, res) => {
    res.json({ status: "success", message: "NichayaVedika backend API server running smoothly!" });
});

// Activate the Server Listening engine
// Replace the old listen block at the bottom of index.js with this:
app.listen(PORT, () => {
    console.log(`🚀 Server executing beautifully on address: http://localhost:${PORT}`);
});


