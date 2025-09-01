// src/server.js
require('dotenv').config();
const express = require('express');
const cors = require('cors');

const routes = require('./routes/notificacao.routes');
const { startConsumer } = require('./services/consumer.service');

const app = express();
app.use(cors());
app.use(express.json());

app.use(routes); // registra /api/notificar e /api/notificacao/status/:id

const port = process.env.PORT || 3000;
app.listen(port, async () => {
  console.log(`API ouvindo em http://localhost:${port}`);
  // inicia o consumidor (lendo a fila de entrada)
  try {
    await startConsumer();
    console.log('Consumer iniciado.');
  } catch (err) {
    console.error('Falha ao iniciar consumer:', err.message);
  }
});
