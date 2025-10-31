const express = require('express');
const mysql = require('mysql2/promise');

const app = express();
const port = 3000;

const config = {
  host: process.env.DB_HOST || 'db',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'nodedb',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
};

let pool;

async function waitForMySQL(retries = 30, delayMs = 2000) {
  for (let i = 1; i <= retries; i++) {
    try {
      const test = await mysql.createConnection({
        host: config.host,
        user: config.user,
        password: config.password
      });
      await test.query(`CREATE DATABASE IF NOT EXISTS \`${config.database}\``);
      await test.end();
      return; // ok
    } catch (err) {
      console.log(`MySQL ainda não aceitando conexões (tentativa ${i}/${retries})...`);
      await new Promise(r => setTimeout(r, delayMs));
    }
  }
  throw new Error('MySQL não ficou disponível a tempo.');
}

async function init() {
  await waitForMySQL();
  pool = mysql.createPool(config);
  await pool.query(`
    CREATE TABLE IF NOT EXISTS people (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255)
    )
  `);
  console.log('MySQL pronto e tabela verificada.');
}

app.get('/', async (req, res) => {
  try {
    const name = `User_${Math.floor(Math.random() * 100000)}`;
    await pool.query(`INSERT INTO people(name) VALUES (?)`, [name]);

    const [rows] = await pool.query(`SELECT name FROM people ORDER BY id DESC`);
    let html = '<h1>Full Cycle Rocks!</h1><ul>';
    rows.forEach(r => (html += `<li>${r.name}</li>`));
    html += '</ul>';
    res.send(html);
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao acessar o banco.');
  }
});

app.listen(port, async () => {
  console.log(`Rodando na porta ${port}`);
  try {
    await init();
  } catch (e) {
    console.error('Falha ao inicializar a conexão com o MySQL:', e.message);
    process.exit(1);
  }
});