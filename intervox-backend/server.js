const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // Add your password if you have one
    database: 'intervox_db'
});

db.connect(err => {
    if (err) console.log("Database Error: " + err.message);
    else console.log("MySQL Connected...");
});

// Registration API
app.post('/api/register', (req, res) => {
    const { name, email, password } = req.body;
    const sql = "INSERT INTO users (name, email, password) VALUES (?, ?, ?)";
    db.query(sql, [name, email, password], (err, result) => {
        if (err) return res.json({ success: false, message: err.message });
        res.json({ success: true });
    });
});

// Login API
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;
    const sql = "SELECT * FROM users WHERE email = ? AND password = ?";
    db.query(sql, [email, password], (err, results) => {
        if (err || results.length === 0) return res.json({ success: false });
        res.json({ success: true, user: results[0] });
    });
});

app.listen(5000, () => console.log("Server running on port 5000"));