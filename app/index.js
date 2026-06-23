
const express = require('express');
const mysql = require('mysql2');
const app = express();

const db = mysql.createConnection({
  host: 'tier3-db.cfqqkiwksj92.ap-south-1.rds.amazonaws.com',
  user: 'admin',
  password: 'aeRP4jxtRWTkeJ4',
  database: 'appdb'
});

db.connect((err) => {
  if (err) {
    console.error('DB connection failed:', err);
  } else {
    console.log('Connected to RDS!');
  }
});

app.get('/', (req, res) => res.send('Hello from the app tier!'));

app.get('/db-test', (req, res) => {
  db.query('SELECT NOW() AS now', (err, results) => {
    if (err) return res.status(500).send('DB query failed');
    res.send(`DB says the time is: ${results[0].now}`);
  });
});

app.listen(3000, '0.0.0.0', () => console.log('App running on port 3000'));