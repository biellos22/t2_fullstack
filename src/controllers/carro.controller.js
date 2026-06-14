const Carro = require('../models/Carro');

class CarroController {
  static async criar(req, res) {
    try {
      const carro = await Carro.create(req.body);
      res.status(201).json(carro);
    } catch (erro) {
      res.status(400).json({ erro: erro.message });
    }
  }

  static async listar(req, res) {
    try {
      const carros = await Carro.find();
      res.json(carros);
    } catch (erro) {
      res.status(500).json({ erro: erro.message });
    }
  }

  static async buscarPorId(req, res) {
    try {
      const carro = await Carro.findById(req.params.id);
      if (!carro) return res.status(404).json({ mensagem: 'Carro não encontrado' });
      res.json(carro);
    } catch (erro) {
      res.status(500).json({ erro: erro.message });
    }
  }

  static async atualizar(req, res) {
    try {
      const carro = await Carro.findByIdAndUpdate(req.params.id, req.body, { new: true });
      if (!carro) return res.status(404).json({ mensagem: 'Carro não encontrado' });
      res.json(carro);
    } catch (erro) {
      res.status(400).json({ erro: erro.message });
    }
  }

  static async eliminar(req, res) {
    try {
      const carro = await Carro.findByIdAndDelete(req.params.id);
      if (!carro) return res.status(404).json({ mensagem: 'Carro não encontrado' });
      res.json({ mensagem: 'Carro eliminado com sucesso' });
    } catch (erro) {
      res.status(500).json({ erro: erro.message });
    }
  }
}

module.exports = CarroController;