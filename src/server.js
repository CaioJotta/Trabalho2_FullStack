const app = require('./app');
const { connectMongo, connectPostgres } = require('./config/db');

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  await connectMongo();
  await connectPostgres();
  app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
};

startServer();