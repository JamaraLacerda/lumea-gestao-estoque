
const db = require('../database/conexao');

function validarProduto(dados) {
    const erros = {};

    if (typeof dados.nome !== 'string' || !dados.nome.trim()) {
        erros.nome = 'Nome do produto é obrigatório!';
    }

    if (typeof dados.descricao !== 'string' || !dados.descricao.trim()) {
        erros.descricao = 'Descrição é obrigatória!';
    }

    if (!Number.isFinite(dados.preco) || dados.preco < 0) {
        erros.preco = 'Informe um preço válido!';
    }

    if (!Number.isInteger(dados.quantidade) || dados.quantidade < 0) {
        erros.quantidade = 'Informe uma quantidade válida!';
    }

    if (typeof dados.categoria !== 'string' || !dados.categoria.trim()) {
        erros.categoria = 'Categoria é obrigatória!';
    }

    return erros;
}

function campos(dados) {
    return [
        dados.nome.trim(),
        dados.descricao.trim(),
        dados.preco,
        dados.quantidade,
        String(dados.codigo_barras || '').trim() || null,
        dados.categoria.trim(),
        dados.validade || null,
        dados.imagem || null
    ];
}

function tratarErro(erro, res) {
    if (erro.code === 'SQLITE_CONSTRAINT') {
        return res.status(409).json({
            mensagem: 'Produto com este nome ou código de barras já cadastrado!'
        });
    }

    return res.status(500).json({
        mensagem: 'Erro ao acessar o banco de dados!'
    });
}

// LISTAR PRODUTOS
exports.listar = (req, res) => {
    db.all('SELECT * FROM produtos', [], (erro, produtos) => {
        if (erro) return tratarErro(erro, res);

        res.json(produtos);
    });
};

// BUSCAR PRODUTO POR ID
exports.buscar = (req, res) => {
    db.get(
        'SELECT * FROM produtos WHERE id = ?',
        [req.params.id],
        (erro, produto) => {
            if (erro) return tratarErro(erro, res);

            if (!produto) {
                return res.status(404).json({
                    mensagem: 'Produto não encontrado!'
                });
            }

            res.json(produto);
        }
    );
};

// CADASTRAR PRODUTO
exports.cadastrar = (req, res) => {
    const dados = req.body || {};
    const erros = validarProduto(dados);

    if (Object.keys(erros).length > 0) {
        return res.status(400).json({ erros });
    }

    const sql = `
        INSERT INTO produtos
        (nome, descricao, preco, quantidade,
         codigo_barras, categoria, validade, imagem)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
    `;

    db.run(sql, campos(dados), function (erro) {
        if (erro) return tratarErro(erro, res);

        res.status(201).json({
            mensagem: 'Produto cadastrado com sucesso!',
            id: this.lastID
        });
    });
};

// ATUALIZAR PRODUTO
exports.atualizar = (req, res) => {
    const dados = req.body || {};
    const erros = validarProduto(dados);

    if (Object.keys(erros).length > 0) {
        return res.status(400).json({ erros });
    }

    const sql = `
        UPDATE produtos
        SET nome = ?, descricao = ?, preco = ?,
            quantidade = ?, codigo_barras = ?,
            categoria = ?, validade = ?, imagem = ?
        WHERE id = ?
    `;

    db.run(
        sql,
        [...campos(dados), req.params.id],
        function (erro) {
            if (erro) return tratarErro(erro, res);

            if (this.changes === 0) {
                return res.status(404).json({
                    mensagem: 'Produto não encontrado!'
                });
            }

            res.json({
                mensagem: 'Produto atualizado com sucesso!'
            });
        }
    );
};

// EXCLUIR PRODUTO
exports.excluir = (req, res) => {
    db.run(
        'DELETE FROM produtos WHERE id = ?',
        [req.params.id],
        function (erro) {
            if (erro) return tratarErro(erro, res);

            if (this.changes === 0) {
                return res.status(404).json({
                    mensagem: 'Produto não encontrado!'
                });
            }

            res.json({
                mensagem: 'Produto excluído com sucesso!'
            });
        }
    );
};
