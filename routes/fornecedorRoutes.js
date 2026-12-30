const express = require('express');
const router = express.Router();
const controller = require('../controllers/fornecedorController');
const associacao = require('../controllers/associacaoController');

router.get('/', controller.listar);
router.get('/:id', controller.buscar);
router.get('/:id/produtos', associacao.produtosDoFornecedor);
router.post('/', controller.cadastrar);
router.put('/:id', controller.atualizar);
router.delete('/:id', controller.excluir);

module.exports = router;