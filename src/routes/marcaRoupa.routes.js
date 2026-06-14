const express = require('express');
const router = express.Router();
const MarcaRoupaController = require('../controllers/marcaRoupa.controller');
const authMiddleware = require('../middlewares/auth.middleware');

router.use(authMiddleware);
router.post('/', MarcaRoupaController.criar);
router.get('/', MarcaRoupaController.listar);
router.get('/:id', MarcaRoupaController.buscarPorId);
router.put('/:id', MarcaRoupaController.atualizar);
router.delete('/:id', MarcaRoupaController.eliminar);

module.exports = router;