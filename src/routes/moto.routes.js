const express = require('express');
const router = express.Router();
const MotoController = require('../controllers/moto.controller');
const authMiddleware = require('../middlewares/auth.middleware');

router.use(authMiddleware);
router.post('/', MotoController.criar);
router.get('/', MotoController.listar);
router.get('/:id', MotoController.buscarPorId);
router.put('/:id', MotoController.atualizar);
router.delete('/:id', MotoController.eliminar);

module.exports = router;