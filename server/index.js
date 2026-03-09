import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE = path.join(__dirname, 'database.json');

const app = express();
app.use(cors());
app.use(express.json());

// Initialize DB if not exists
if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({
        leaderboard: [
            { name: 'Alex', score: 850 },
            { name: 'Vaishnavi', score: 800 },
            { name: 'John', score: 750 }
        ]
    }));
}

function getLeaderboard() {
    const data = fs.readFileSync(DB_FILE, 'utf8');
    return JSON.parse(data).leaderboard;
}

function saveLeaderboard(data) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ leaderboard: data }, null, 2));
}

app.get('/api/leaderboard', (req, res) => {
    const lb = getLeaderboard();
    lb.sort((a, b) => b.score - a.score);
    res.json(lb.slice(0, 10)); // Top 10
});

app.post('/api/leaderboard', (req, res) => {
    const { name, score } = req.body;

    if (!name || score === undefined) {
        return res.status(400).json({ error: 'Name and score are required' });
    }

    const lb = getLeaderboard();
    lb.push({ name, score });
    lb.sort((a, b) => b.score - a.score);

    saveLeaderboard(lb);

    res.status(201).json({ message: 'Score saved successfully' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
