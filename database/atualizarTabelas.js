const db = require('./conexao');

db.exec(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS produtos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        descricao TEXT,
        preco REAL NOT NULL CHECK (preco >= 0),
        quantidade INTEGER NOT NULL CHECK (quantidade >= 0),
        codigo_barras TEXT,
        categoria TEXT,
        validade TEXT,
        imagem TEXT
    );

    CREATE TABLE IF NOT EXISTS fornecedores (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        cnpj TEXT NOT NULL UNIQUE,
        telefone TEXT,
        email TEXT,
        endereco TEXT,
        contato TEXT
    );

    CREATE TABLE IF NOT EXISTS produto_fornecedor (
        produto_id INTEGER NOT NULL,
        fornecedor_id INTEGER NOT NULL,
        PRIMARY KEY (produto_id, fornecedor_id),
        FOREIGN KEY (produto_id)
            REFERENCES produtos(id) ON DELETE CASCADE,
        FOREIGN KEY (fornecedor_id)
            REFERENCES fornecedores(id) ON DELETE CASCADE
    );

    CREATE UNIQUE INDEX IF NOT EXISTS idx_produto_nome
    ON produtos (LOWER(TRIM(nome)));

    CREATE UNIQUE INDEX IF NOT EXISTS idx_codigo_barras
    ON produtos (codigo_barras);

    CREATE UNIQUE INDEX IF NOT EXISTS idx_cnpj_normalizado
    ON fornecedores (
        REPLACE(REPLACE(REPLACE(cnpj, '.', ''), '/', ''), '-', '')
    );

`, (erro) => {
    if (erro) {
        console.error('Erro ao criar tabelas:', erro.message);
    } else {
        console.log('Tabelas criadas com sucesso!');
    }
});
