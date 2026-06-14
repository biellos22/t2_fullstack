const Moto = require('../models/Moto');

class MotoController {
  static async criar(req, res) {
    try {
      const moto = await Moto.create(req.body);
      res.status(201).json(moto);
    } catch (erro) {
      res.status(400).json({ erro: erro.message });
    }
  }

  static async listar(req, res) {
    try {
      const motos = await Moto.find();
      res.json(motos);
    } catch (erro) {
      res.status(500).json({ erro: erro.message });
    }
  }

  static async buscarPorId(req, res) {
    try {
      const moto = await Moto.findById(req.params.id);
      if (!moto) return res.status(404).json({ mensagem: 'Moto não encontrada' });
      res.json(moto);
    } catch (erro) {
      res.status(500).json({ erro: erro.message });
    }
  }

  static async atualizar(req, res) {
    try {
      const moto = await Moto.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!moto) return res.status(404).json({ mensagem: 'Moto não encontrada' });
      res.json(moto);
    } catch (erro) {
      res.status(400).json({ erro: erro.message });
    }
  }

  static async eliminar(req, res) {
    try {
      const moto = await Moto.findByIdAndDelete(req.params.id);
      if (!moto) return res.status(404).json({ mensagem: 'Moto não encontrada' });
      res.json({ mensagem: 'Moto eliminada com sucesso' });
    } catch (erro) {
      res.status(500).json({ erro: erro.message });
    }
  }
}

module.exports = MotoController;