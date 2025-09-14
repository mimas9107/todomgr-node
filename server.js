// server.js
const express = require('express');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const port = 3000;

// 定義資料庫路徑
const dbPath = path.join(process.env.HOME || process.env.USERPROFILE, '.local', 'share', 'todomgr.db');
const db = new sqlite3.Database(dbPath, sqlite3.OPEN_READONLY, (err) => {
    if (err) {
        console.error('無法連接到資料庫:', err.message);
    } else {
        console.log('成功連接到 SQLite 資料庫.');
    }
});

// 提供靜態檔案 (HTML, CSS, JS)
app.use(express.static('public'));

// API 路由: 獲取所有未完成的任務
app.get('/api/tasks', (req, res) => {
    const sql = `
        SELECT id, content, status, due_at 
        FROM tasks 
        WHERE status IN ('pending', 'in_progress', 'done')
        ORDER BY due_at ASC, id ASC
    `;
    db.all(sql, [], (err, rows) => {
        if (err) {
            res.status(500).json({ error: err.message });
            return;
        }
        res.json(rows);
    });
});

app.listen(port, () => {
    console.log(`伺服器正在 http://localhost:${port} 運行`);
});
