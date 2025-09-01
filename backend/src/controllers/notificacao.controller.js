// src/controllers/notificacao.controller.js
const { publishEntrada } = require('../services/publisher.service');
const { status } = require('../status-store');

async function postNotificar(req, res) {
  const { mensagemId, conteudoMensagem } = req.body || {};

  if (!mensagemId || !String(mensagemId).trim()) {
    return res.status(400).json({ error: 'mensagemId é obrigatório (gerado no frontend).' });
  }
  if (!conteudoMensagem || !String(conteudoMensagem).trim()) {
    return res.status(400).json({ error: 'conteudoMensagem é obrigatório.' });
  }

  // marca status inicial para o polling
  status.set(mensagemId, 'AGUARDANDO_PROCESSAMENTO');

  // publica na fila de entrada
  await publishEntrada({ mensagemId, conteudoMensagem });

  // 202 = recebido para processamento
  return res.status(202).json({ mensagemId, received: true });
}

function getStatus(req, res) {
  const id = req.params.id;
  const st = status.get(id) || 'DESCONHECIDO';
  return res.json({ mensagemId: id, status: st });
}

module.exports = { postNotificar, getStatus };
