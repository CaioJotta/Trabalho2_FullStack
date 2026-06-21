const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Usuario = require('../models/Usuario');
const { Carro, Moto, MarcaRoupa } = require('../models/NoSQLModels');
const auth = require('../middlewares/auth');

const router = express.Router();

router.post('/registro', async (req, res) => {
  try {
    const { nome, email, senha } = req.body;
    const salt = await bcrypt.genSalt(10);
    const senhaHash = await bcrypt.hash(senha, salt);
    
    const usuario = await Usuario.create({ nome, email, senha: senhaHash });
    res.status(201).json({ id: usuario.id, nome: usuario.nome });
  } catch (error) {
    res.status(400).json({ erro: error.message });
  }
});

router.post('/login', async (req, res) => {
  const { email, senha } = req.body;
  const usuario = await Usuario.findOne({ where: { email } });
  
  if (!usuario) return res.status(400).json({ msg: 'Credenciais inválidas' });

  const senhaValida = await bcrypt.compare(senha, usuario.senha);
  if (!senhaValida) return res.status(400).json({ msg: 'Credenciais inválidas' });

  const token = jwt.sign({ id: usuario.id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ token });
});

router.post('/carros', auth, async (req, res) => {
  const carro = await Carro.create(req.body);
  res.status(201).json(carro);
});

router.get('/carros', auth, async (req, res) => {
  const carros = await Carro.find();
  res.json(carros);
});

router.post('/motos', auth, async (req, res) => {
  const moto = await Moto.create(req.body);
  res.status(201).json(moto);
});

router.get('/motos', auth, async (req, res) => {
  const motos = await Moto.find();
  res.json(motos);
});

router.post('/roupas', auth, async (req, res) => {
  const roupa = await MarcaRoupa.create(req.body);
  res.status(201).json(roupa);
});

router.get('/roupas', auth, async (req, res) => {
  const roupas = await MarcaRoupa.find();
  res.json(roupas);
});

module.exports = router;