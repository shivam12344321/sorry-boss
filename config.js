const mysql = require('mysql2/promise');

const pool = mysql.createPool({
  host: 'vineet-dabba',
  user: 'vineet5581',
  password: '5581',
  database: 'node_mysql_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

module.exports = pool;