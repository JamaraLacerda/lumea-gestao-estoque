
const db = require('./conexao');

const sql = `
  PRAGMA foreign_keys = ON;

  BEGIN TRANSACTION;

  INSERT OR IGNORE INTO produtos
  (nome, descricao, preco, quantidade, codigo_barras, categoria)
  VALUES
  (
    'Chaveiro Hello Kitty',
    'Chaveiro decorativo da Hello Kitty com laço rosa',
    29.90, 20, '7890000000017', 'Acessórios'
  ),
  (
    'Boneca Coraline',
    'Boneca colecionável inspirada no filme Coraline',
    89.90, 5, '7890000000024', 'Colecionáveis'
  ),
  (
    'Caneca Luna',
    'Caneca de cerâmica com luas e estrelas',
    39.90, 10, '7890000000031', 'Utilidades'
  );

  INSERT OR IGNORE INTO fornecedores
  (nome, cnpj, telefone, email, endereco, contato)
  VALUES
  (
    'Kawaii Imports',
    '12345678000195',
    '(61) 98888-0000',
    'vendas@kawaii.example',
    'Rua das Flores, 120 - Brasília, DF',
    'Sofia Martins'
  ),
  (
    'Other World Collectibles',
    '11222333000181',
    '(61) 97777-0000',
    'contato@otherworld.example',
    'Rua das Estrelas, 250 - Brasília, DF',
    'Alice Morgan'
  );

  INSERT OR IGNORE INTO produto_fornecedor
  (produto_id, fornecedor_id)
  SELECT p.id, f.id
  FROM produtos p, fornecedores f
  WHERE p.codigo_barras = '7890000000017'
  AND f.cnpj = '12345678000195';

  INSERT OR IGNORE INTO produto_fornecedor
  (produto_id, fornecedor_id)
  SELECT p.id, f.id
  FROM produtos p, fornecedores f
  WHERE p.codigo_barras = '7890000000024'
  AND f.cnpj = '11222333000181';

  COMMIT;
`;

db.exec(sql, (erro) => {
  if (erro) {
    console.error('Erro ao inserir dados:', erro.message);
    process.exitCode = 1;

    db.run('ROLLBACK', () => db.close());
    return;
  }

  console.log('Dados de demonstração inseridos com sucesso!');
  db.close();
});
