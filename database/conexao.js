const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'estoque.db');

const db = new sqlite3.Database(dbPath, (erro) => {
    if (erro) {
        console.error('Erro ao conectar ao banco de dados:', erro.message);
    } else {
        console.log('Banco de dados conectado com sucesso!');
    }
});

module.exports = db;