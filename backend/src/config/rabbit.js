// src/config/rabbit.js
const amqp = require('amqplib');

let channel;

async function getChannel() {
  if (channel) return channel;                       // 1) reutiliza se já existir
  const url = process.env.AMQP_URL;                  // 2) lê do .env
  if (!url) throw new Error('AMQP_URL não definida'); 
  const conn = await amqp.connect(url);              // 3) abre conexão
  channel = await conn.createChannel();              // 4) cria 1 channel
  return channel;                                    // 5) usa sempre o mesmo
}

module.exports = { getChannel };