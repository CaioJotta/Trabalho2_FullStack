const mongoose = require('mongoose');
const { Sequelize } = require('sequelize');
require('dotenv').config();

const connectMongo = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Conectado');
  } catch (error) {
    console.error('Erro no MongoDB:', error);
  }
};

const sequelize = new Sequelize(process.env.PG_URI, {
  dialect: 'postgres',
  logging: false,
});

const connectPostgres = async () => {
  try {
    await sequelize.authenticate();
    await sequelize.sync(); 
    console.log('PostgreSQL Conectado');
  } catch (error) {
    console.error('Erro no PostgreSQL:', error);
  }
};

module.exports = { connectMongo, connectPostgres, sequelize };