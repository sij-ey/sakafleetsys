const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost',
  database: 'saka_fleet',
  password: 'admin',
  port: 5432,
});

module.exports = pool;