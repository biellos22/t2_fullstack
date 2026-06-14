const express = require('express');
const router = express.Router();
const AuthController = require('../controllers/auth.controller');

/**
 * @swagger
 *  /api/auth/login:
 *  post:
 *  summary: Autentica o usuário e retorna o Token JWT
 *  tags: [Autenticação]
 *  requestBody:
 *  required: true
 *  content:
 *  application/json:
 *  schema:
 *  type: object
 *  properties:
 *  email:
 *  type: string
 *  example: teste@escola.com
 *  senha:
 *  type: string
 *  example: 123456
 *  responses:
 *  200:
 *  description: Login realizado com sucesso
 *  401:
 *  description: Credenciais inválidas
 */
router.post('/login', AuthController.login);

module.exports = router;