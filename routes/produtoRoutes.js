const express = require('express');
const router = express.Router();

const controller = require('../controllers/produtoController');
const associacao = require('../controllers/associacaoController');

router.get('/', controller.listar);
router.get('/:id', controller.buscar);
router.get('/:id/fornecedores', associacao.fornecedoresDoProduto);
router.post('/', controller.cadastrar);
router.put('/:id', controller.atualizar);
router.delete('/:id', controller.excluir);

module.exports = router;