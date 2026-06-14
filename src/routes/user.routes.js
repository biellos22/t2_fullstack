const express = require('express');
const router = express.Router();
const UserController = require('../controllers/user.controller');

router.post('/', UserController.criar);
router.get('/', UserController.listar);
router.get('/:id', UserController.buscarPorId);
router.put('/:id', UserController.atualizar);
router.delete('/:id', UserController.deletar);

module.exports = router;