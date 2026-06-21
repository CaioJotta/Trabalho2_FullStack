const express = require('express');
const helmet = require('helmet'); 
const swaggerUi = require('swagger-ui-express');
const swaggerDocument = require('../swagger.json');
const rotas = require('./routes/routes');

const app = express();
app.use(helmet()); 
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use('/api', rotas);

module.exports = app;