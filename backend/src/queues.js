// src/queues.js
const NAME = (process.env.APP_NAME || 'app')
  .toLowerCase()
  .replace(/\s+/g, '');

const ENTRADA = `fila.notificacao.entrada.${NAME}`;
const STATUS  = `fila.notificacao.status.${NAME}`;

module.exports = { NAME, ENTRADA, STATUS };
