// backend/src/controllers/notificacao.controller.test.js
// Testes mínimos do controller usando Jest, sem RabbitMQ real

jest.mock('../services/publisher.service', () => ({
    publishEntrada: jest.fn(async () => true),
  }));
  
  const { publishEntrada } = require('../services/publisher.service');
  const { postNotificar } = require('./notificacao.controller');
  const { status } = require('../status-store');
  
  function mockRes() {
    return {
      status: jest.fn().mockReturnThis(),
      json: jest.fn(),
    };
  }
  
  beforeEach(() => {
    status.clear();       // limpa o "banco" em memória antes de cada teste
    jest.clearAllMocks(); // limpa contadores das funções mockadas
  });
  
  test('retorna 400 se faltar mensagemId', async () => {
    const req = { body: { conteudoMensagem: 'Oi' } };
    const res = mockRes();
  
    await postNotificar(req, res);
  
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ error: expect.stringMatching(/mensagemId/i) })
    );
    expect(publishEntrada).not.toHaveBeenCalled();
  });
  
  test('retorna 400 se faltar conteudoMensagem', async () => {
    const req = { body: { mensagemId: 'abc-123' } };
    const res = mockRes();
  
    await postNotificar(req, res);
  
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({ error: expect.stringMatching(/conteudoMensagem/i) })
    );
    expect(publishEntrada).not.toHaveBeenCalled();
  });
  
  test('retorna 202 e publica quando request é válido', async () => {
    const req = { body: { mensagemId: 'abc-123', conteudoMensagem: 'Olá' } };
    const res = mockRes();
  
    await postNotificar(req, res);
  
    expect(publishEntrada).toHaveBeenCalledWith(
      expect.objectContaining({ mensagemId: 'abc-123', conteudoMensagem: 'Olá' })
    );
    expect(res.status).toHaveBeenCalledWith(202);
    expect(res.json).toHaveBeenCalledWith({ mensagemId: 'abc-123', received: true });
  });  