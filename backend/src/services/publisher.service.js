// src/services/publisher.service.js
const { getChannel } = require('../config/rabbit');
const { ENTRADA } = require('../queues');

async function publishEntrada(payload) {
  const ch = await getChannel();
  await ch.assertQueue(ENTRADA, { durable: true });
  ch.sendToQueue(ENTRADA, Buffer.from(JSON.stringify(payload)), { persistent: true });
  return true;
}

module.exports = { publishEntrada };