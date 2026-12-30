
const db = require('../database/conexao');
const validarCnpj = require('../utils/validarCnpj');

function validarFornecedor(dados) {
    const erros = {};

    const obrigatorios = {
        nome: 'Nome da empresa',
        cnpj: 'CNPJ',
        endereco: 'Endereço',
        telefone: 'Telefone',
        email: 'E-mail',
        contato: 'Responsável pelo contato'
    };

    for (const [campo, titulo] of Object.entries(obrigatorios)) {
        if (
            typeof dados[campo] !== 'string' ||
            !dados[campo].trim()
        ) {
            erros[campo] = `${titulo} é obrigatório!`;
        }
    }

    if (!erros.cnpj && !validarCnpj(dados.cnpj)) {
        erros.cnpj = 'CNPJ inválido!';
    }

    if (
        !erros.email &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email.trim())
    ) {
        erros.email = 'E-mail inválido!';
    }

    if (
        !erros.telefone &&
        !/^\d{10,11}$/.test(dados.telefone.replace(/\D/g, ''))
    ) {
        erros.telefone = 'Telefone inválido!';
    }

    return erros;
}

function campos(dados) {
    return [
        dados.nome.trim(),
        dados.cnpj.replace(/\D/g, ''),
        dados.telefone.trim(),
        dados.email.trim(),
        dados.endereco.trim(),
        dados.contato.trim()
    ];
}

function tratarErro(erro, res) {
    if (erro.code === 'SQLITE_CONSTRAINT') {
        return res.status(409).json({
            mensagem: 'Fornecedor com esse CNPJ já está cadastrado!'
        });
    }

    return res.status(500).json({
        mensagem: 'Erro ao acessar o banco de dados!'
    });
}

// LISTAR FORNECEDORES
exports.listar = (req, res) => {
    db.all('SELECT * FROM fornecedores', [], (erro, fornecedores) => {
        if (erro) return tratarErro(erro, res);

        res.json(fornecedores);
    });
};

// BUSCAR FORNECEDOR POR ID
exports.buscar = (req, res) => {
    db.get(
        'SELECT * FROM fornecedores WHERE id = ?',
        [req.params.id],
        (erro, fornecedor) => {
            if (erro) return tratarErro(erro, res);

            if (!fornecedor) {
                return res.status(404).json({
                    mensagem: 'Fornecedor não encontrado!'
                });
            }

            res.json(fornecedor);
        }
    );
};

// CADASTRAR FORNECEDOR
exports.cadastrar = (req, res) => {
    const dados = req.body || {};
    const erros = validarFornecedor(dados);

    if (Object.keys(erros).length > 0) {
        return res.status(400).json({ erros });
    }

    const sql = `
        INSERT INTO fornecedores
        (nome, cnpj, telefone, email, endereco, contato)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.run(sql, campos(dados), function (erro) {
        if (erro) return tratarErro(erro, res);

        res.status(201).json({
            mensagem: 'Fornecedor cadastrado com sucesso!',
            id: this.lastID
        });
    });
};

// ATUALIZAR FORNECEDOR
exports.atualizar = (req, res) => {
    const dados = req.body || {};
    const erros = validarFornecedor(dados);

    if (Object.keys(erros).length > 0) {
        return res.status(400).json({ erros });
    }

    const sql = `
        UPDATE fornecedores
        SET nome = ?, cnpj = ?, telefone = ?,
            email = ?, endereco = ?, contato = ?
        WHERE id = ?
    `;

    db.run(
        sql,
        [...campos(dados), req.params.id],
        function (erro) {
            if (erro) return tratarErro(erro, res);

            if (this.changes === 0) {
                return res.status(404).json({
                    mensagem: 'Fornecedor não encontrado!'
                });
            }

            res.json({
                mensagem: 'Fornecedor atualizado com sucesso!'
            });
        }
    );
};

// EXCLUIR FORNECEDOR
exports.excluir = (req, res) => {
    db.run(
        'DELETE FROM fornecedores WHERE id = ?',
        [req.params.id],
        function (erro) {
            if (erro) return tratarErro(erro, res);

            if (this.changes === 0) {
                return res.status(404).json({
                    mensagem: 'Fornecedor não encontrado!'
                });
            }

            res.json({
                mensagem: 'Fornecedor excluído com sucesso!'
            });
        }
    );
};
