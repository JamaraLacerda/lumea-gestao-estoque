
const db = require('../database/conexao');

// LISTAR ASSOCIAÇÕES
exports.listar = (req, res) => {
    const sql = `
        SELECT
            p.id AS produto_id,
            p.nome AS produto,
            f.id AS fornecedor_id,
            f.nome AS fornecedor
        FROM produto_fornecedor pf
        INNER JOIN produtos p ON p.id = pf.produto_id
        INNER JOIN fornecedores f ON f.id = pf.fornecedor_id
    `;

    db.all(sql, [], (erro, associacoes) => {
        if (erro) {
            return res.status(500).json({
                mensagem: 'Erro ao listar associações!'
            });
        }

        res.json(associacoes);
    });
};

// CADASTRAR ASSOCIAÇÃO
exports.cadastrar = (req, res) => {
    const { produto_id, fornecedor_id } = req.body || {};

    if (
        !Number.isInteger(produto_id) ||
        !Number.isInteger(fornecedor_id) ||
        produto_id <= 0 ||
        fornecedor_id <= 0
    ) {
        return res.status(400).json({
            mensagem: 'Selecione um produto e um fornecedor!'
        });
    }

    const sql = `
        INSERT INTO produto_fornecedor
        (produto_id, fornecedor_id)
        VALUES (?, ?)
    `;

    db.run(sql, [produto_id, fornecedor_id], function (erro) {
        if (erro) {
            if (erro.message.includes('UNIQUE constraint')) {
                return res.status(409).json({
                    mensagem: 'Fornecedor já está associado a este produto!'
                });
            }

            if (erro.message.includes('FOREIGN KEY constraint')) {
                return res.status(404).json({
                    mensagem: 'Produto ou fornecedor não encontrado!'
                });
            }

            return res.status(500).json({
                mensagem: 'Erro ao criar associação!'
            });
        }

        res.status(201).json({
            mensagem: 'Fornecedor associado com sucesso ao produto!'
        });
    });
};

// EXCLUIR ASSOCIAÇÃO
exports.excluir = (req, res) => {
    const { produto_id, fornecedor_id } = req.params;

    const sql = `
        DELETE FROM produto_fornecedor
        WHERE produto_id = ? AND fornecedor_id = ?
    `;

    db.run(sql, [produto_id, fornecedor_id], function (erro) {
        if (erro) {
            return res.status(500).json({
                mensagem: 'Erro ao excluir associação!'
            });
        }

        if (this.changes === 0) {
            return res.status(404).json({
                mensagem: 'Associação não encontrada!'
            });
        }

        res.json({
            mensagem: 'Fornecedor desassociado com sucesso!'
        });
    });
};

// LISTAR FORNECEDORES DE UM PRODUTO
exports.fornecedoresDoProduto = (req, res) => {
    const sql = `
        SELECT f.*
        FROM fornecedores f
        INNER JOIN produto_fornecedor pf
            ON pf.fornecedor_id = f.id
        WHERE pf.produto_id = ?
    `;

    db.all(sql, [req.params.id], (erro, fornecedores) => {
        if (erro) {
            return res.status(500).json({
                mensagem: 'Erro ao consultar fornecedores!'
            });
        }

        res.json(fornecedores);
    });
};

// LISTAR PRODUTOS DE UM FORNECEDOR
exports.produtosDoFornecedor = (req, res) => {
    const sql = `
        SELECT p.*
        FROM produtos p
        INNER JOIN produto_fornecedor pf
            ON pf.produto_id = p.id
        WHERE pf.fornecedor_id = ?
    `;

    db.all(sql, [req.params.id], (erro, produtos) => {
        if (erro) {
            return res.status(500).json({
                mensagem: 'Erro ao consultar produtos!'
            });
        }

        res.json(produtos);
    });
};
