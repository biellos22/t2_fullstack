const express = require('express');
const router = express.Router();
const CarroController = require('../controllers/carro.controller');
const authMiddleware = require('../middlewares/auth.middleware');

router.use(authMiddleware);
router.post('/', CarroController.criar);
router.get('/', CarroController.listar);
router.get('/:id', CarroController.buscarPorId);
router.put('/:id', CarroController.atualizar);
router.delete('/:id', CarroController.eliminar);
module.exports = router;