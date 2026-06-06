const { Pool } = require('pg');

const pool = new Pool({
  user: 'postgres',
  host: 'localhost', //host or IP
  database: 'db_name',
  password: '' ,//your password
  port: 5432, //port number
});

module.exports = pool;
