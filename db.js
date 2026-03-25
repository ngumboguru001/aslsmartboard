const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '', // your MySQL password
  database: 'your_database_name'
});

db.connect(err => {
  if (err) {
    console.log('DB connection error:', err);
  } else {
    console.log('MySQL connected successfully');
  }
});

module.exports = db;