// src/services/consumer.service.js
const { getChannel } = require('../config/rabbit');
const { ENTRADA, STATUS } = require('../queues');
const { status } = require('../status-store');

async function startConsumer() {
  const ch = await getChannel();
  await ch.assertQueue(ENTRADA, { durable: true });
  await ch.assertQueue(STATUS,  { durable: true });

  await ch.consume(ENTRADA, async (msg) => {
    if (!msg) return;

    const data = JSON.parse(msg.content.toString());
    const { mensagemId } = data;

    try {
      // simula 1–2 segundos de processamento
      await new Promise(r => setTimeout(r, 1000 + Math.random() * 1000));

      // 20% de chance de falha
      const falhou = Math.random() < 0.2;
      const st = falhou ? 'FALHA_PROCESSAMENTO' : 'PROCESSADO_SUCESSO';

      // atualiza memória para o endpoint de polling
      status.set(mensagemId, st);

      // publica também na fila de status (exigência do PDF)
      ch.sendToQueue(
        STATUS,
        Buffer.from(JSON.stringify({ mensagemId, status: st })),
        { persistent: true }
      );

      ch.ack(msg);
    } catch (e) {
      status.set(mensagemId, 'FALHA_PROCESSAMENTO');
      ch.ack(msg);
    }
  });
}

module.exports = { startConsumer };
