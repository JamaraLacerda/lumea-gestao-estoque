const express = require('express');
const router = express.Router();
const controller = require('../controllers/associacaoController');

router.get('/', controller.listar);
router.post('/', controller.cadastrar);
router.delete('/:produto_id/:fornecedor_id', controller.excluir);

module.exports = router;