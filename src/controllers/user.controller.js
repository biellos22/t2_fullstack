const User = require('../models/User');

class UserController {
  static async criar(req, res) {
    try {
      const { nome, email, senha } = req.body;
      const novoUser = await User.create({ nome, email, senha });
      
      const userSemSenha = novoUser.toJSON();
      delete userSemSenha.senha; 
      
      res.status(201).json(userSemSenha);
    } catch (erro) {
      res.status(400).json({ erro: erro.message });
    }
  }

  static async listar(req, res) {
    try {
      const users = await User.findAll({ attributes: { exclude: ['senha'] } });
      res.json(users);
    } catch (erro) {
      res.status(500).json({ erro: erro.message });
    }
  }

  static async buscarPorId(req, res) {
    try {
      const user = await User.findByPk(req.params.id, { attributes: { exclude: ['senha'] } });
      if (!user) return res.status(404).json({ mensagem: 'Usuário não encontrado' });
      res.json(user);
    } catch (erro) {
      res.status(500).json({ erro: erro.message });
    }
  }

  static async atualizar(req, res) {
    try {
      const { nome, email, senha } = req.body;
      const user = await User.findByPk(req.params.id);
      if (!user) return res.status(404).json({ mensagem: 'Usuário não encontrado' });

      await user.update({ nome, email, senha });
      res.json({ mensagem: 'Usuário atualizado com sucesso' });
    } catch (erro) {
      res.status(400).json({ erro: erro.message });
    }
  }

  static async deletar(req, res) {
    try {
      const user = await User.findByPk(req.params.id);
      if (!user) return res.status(404).json({ mensagem: 'Usuário não encontrado' });

      await user.destroy();
      res.json({ mensagem: 'Usuário deletado com sucesso' });
    } catch (erro) {
      res.status(500).json({ erro: erro.message });
    }
  }
}

module.exports = UserController;