const express = require('express');
const cors = require('cors');

require('./database/tabelas');

const produtoRoutes = require('./routes/produtoRoutes');
const fornecedorRoutes = require('./routes/fornecedorRoutes');
const associacaoRoutes = require('./routes/associacaoRoutes');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json({ limit: '5mb' }));

// Rota inicial
app.get('/', (req, res) => {
    res.json({
        mensagem: 'API de Controle de Estoque funcionando!'
    });
});

// Rotas do sistema
app.use('/produtos', produtoRoutes);
app.use('/fornecedores', fornecedorRoutes);
app.use('/associacoes', associacaoRoutes);

// Iniciar servidor local
app.listen(PORT, '127.0.0.1', () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});