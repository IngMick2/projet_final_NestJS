const mysql = require('mysql2');

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '',
});

connection.query(
  'CREATE DATABASE IF NOT EXISTS mini_banque',
  (err) => {
    if (err) {
      console.error('Erreur création BD:', err);
    } else {
      console.log('Base de données prête');
    }
    connection.end();
  }
);
