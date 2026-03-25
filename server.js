const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('API is working 🚀');
});

const db = mysql.createConnection({
    
  host: 'localhost',
  user: 'root',
  password: '',
  database: 'asl_smartboard'
});
db.connect(err => {
  if (err) {
    console.log('❌ Database connection failed:', err);
  } else {
    console.log('✅ Connected to MySQL');
  }
});

// ✅ CREATE TASK
app.post('/add-task', (req, res) => {
  const { user_id, text, date, type } = req.body;

  db.query(
    'INSERT INTO tasks (user_id, text, date, type) VALUES (?, ?, ?, ?)',
    [user_id, text, date, type],
    (err, result) => {
      if (err) return res.send(err);
      res.send({ success: true });
    }
  );
});

// ✅ GET TASKS
app.get('/tasks/:user_id', (req, res) => {
  db.query(
    'SELECT * FROM tasks WHERE user_id = ?',
    [req.params.user_id],
    (err, results) => {
      if (err) return res.send(err);
      res.send(results);
    }
  );
});

// ✅ UPDATE TASK
app.put('/task/:id', (req, res) => {
  const { done, type } = req.body;

  db.query(
    'UPDATE tasks SET done = ?, type = ? WHERE id = ?',
    [done, type, req.params.id],
    (err) => {
      if (err) return res.send(err);
      res.send({ success: true });
    }
  );
});

// ✅ DELETE TASK
app.delete('/task/:id', (req, res) => {
  db.query('DELETE FROM tasks WHERE id = ?', [req.params.id], (err) => {
    if (err) return res.send(err);
    res.send({ success: true });
  });
});

app.listen(3000, () => console.log('Server running on port 3000'));