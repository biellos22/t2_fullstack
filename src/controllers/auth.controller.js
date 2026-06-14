const User = require('../models/User');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

class AuthController {
  static async login(req, res) {
    try {
      const { email, senha } = req.body;
      const user = await User.findOne({ where: { email } });
      if (!user) {
        return res.status(401).json({ erro: 'Credenciais inválidas' });
      }
      const senhaValida = await bcrypt.compare(senha, user.senha);
      if (!senhaValida) {
        return res.status(401).json({ erro: 'Credenciais inválidas' });
      }
      const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
        expiresIn: '2h'
      });

      res.json({
        mensagem: 'Login realizado com sucesso',
        token,
        user: { id: user.id, nome: user.nome, email: user.email }
      });
    } catch (erro) {
      res.status(500).json({ erro: 'Erro interno no servidor' });
    }
  }
}

module.exports = AuthController;