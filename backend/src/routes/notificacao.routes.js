// src/routes/notificacao.routes.js
const express = require('express');
const { postNotificar, getStatus } = require('../controllers/notificacao.controller');

const router = express.Router();

router.post('/api/notificar', postNotificar);
router.get('/api/notificacao/status/:id', getStatus);

module.exports = router;