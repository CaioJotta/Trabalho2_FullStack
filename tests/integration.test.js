const request = require('supertest');
const app = require('../src/app');
const mongoose = require('mongoose');
const { sequelize } = require('../src/config/db');

const emailTeste = `teste_${Date.now()}@teste.com`;

beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI || 'mongodb://mongo:27017/catalogo_db', {
    serverSelectionTimeoutMS: 5000
  });
  await sequelize.authenticate();
  await sequelize.sync();
});

afterAll(async () => {
  await sequelize.close();
  await mongoose.connection.close();
});

describe('API Integration Tests', () => {
  let token;

  it('Deve registrar um novo usuário', async () => {
    const res = await request(app)
      .post('/api/registro')
      .send({ nome: 'Teste', email: emailTeste, senha: '123' });
    expect(res.statusCode).toEqual(201);
  });

  it('Deve fazer login e retornar o JWT', async () => {
    const res = await request(app)
      .post('/api/login')
      .send({ email: emailTeste, senha: '123' });
    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('token');
    token = res.body.token; 
  });

  it('Deve bloquear acesso a /carros sem token', async () => {
    const res = await request(app).get('/api/carros');
    expect(res.statusCode).toEqual(401);
  });

  it('Deve criar um carro usando token JWT', async () => {
    const res = await request(app)
      .post('/api/carros')
      .set('Authorization', `Bearer ${token}`)
      .send({ modelo: 'Fusca', ano: 1970 });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('modelo', 'Fusca');
  }, 10000); 

  it('Deve criar uma moto usando token JWT', async () => {
    const res = await request(app)
      .post('/api/motos')
      .set('Authorization', `Bearer ${token}`)
      .send({ modelo: 'CB 500', cilindradas: 500 });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('modelo', 'CB 500');
  }, 10000);

  it('Deve criar uma marca de roupa usando token JWT', async () => {
    const res = await request(app)
      .post('/api/roupas')
      .set('Authorization', `Bearer ${token}`)
      .send({ nome: 'Nike', pais: 'EUA' });
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('nome', 'Nike');
  }, 10000);
});