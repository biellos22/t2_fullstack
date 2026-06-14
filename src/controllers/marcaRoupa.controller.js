const MarcaRoupa = require('../models/MarcaRoupa');

class MarcaRoupaController {
  static async criar(req, res) {
    try {
      const marcaRoupa = await MarcaRoupa.create(req.body);
      res.status(201).json(marcaRoupa);
    } catch (erro) {
      res.status(400).json({ erro: erro.message });
    }
  }

  static async listar(req, res) {
    try {
      const marcas = await MarcaRoupa.find();
      res.json(marcas);
    } catch (erro) {
      res.status(500).json({ erro: erro.message });
    }
  }

  static async buscarPorId(req, res) {
    try {
      const marcaRoupa = await MarcaRoupa.findById(req.params.id);
      if (!marcaRoupa) return res.status(404).json({ mensagem: 'Marca de roupa não encontrada' });
      res.json(marcaRoupa);
    } catch (erro) {
      res.status(500).json({ erro: erro.message });
    }
  }

  static async atualizar(req, res) {
    try {
      const marcaRoupa = await MarcaRoupa.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!marcaRoupa) return res.status(404).json({ mensagem: 'Marca de roupa não encontrada' });
      res.json(marcaRoupa);
    } catch (erro) {
      res.status(400).json({ erro: erro.message });
    }
  }

  static async eliminar(req, res) {
    try {
      const marcaRoupa = await MarcaRoupa.findByIdAndDelete(req.params.id);
      if (!marcaRoupa) return res.status(404).json({ mensagem: 'Marca de roupa não encontrada' });
      res.json({ mensagem: 'Marca de roupa eliminada com sucesso' });
    } catch (erro) {
      res.status(500).json({ erro: erro.message });
    }
  }
}

module.exports = MarcaRoupaController;