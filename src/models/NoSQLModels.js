const mongoose = require('mongoose');

const carroSchema = new mongoose.Schema({
  modelo: { type: String, required: true },
  ano: { type: Number, required: true },
});

const motoSchema = new mongoose.Schema({
  modelo: { type: String, required: true },
  cilindradas: { type: Number, required: true },
});

const marcaRoupaSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  pais: { type: String, required: true },
});

module.exports = {
  Carro: mongoose.model('Carro', carroSchema),
  Moto: mongoose.model('Moto', motoSchema),
  MarcaRoupa: mongoose.model('MarcaRoupa', marcaRoupaSchema)
};