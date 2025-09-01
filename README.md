# Projeto VR Software — Teste Prático (Full-Stack)

Implementação do desafio com **Node/Express + RabbitMQ + Angular (Material)**.
Frontend usa **polling** para atualização de status.

## Requisitos
- Node 20+ e npm
- Angular CLI 20+
- Conta RabbitMQ

## Estrutura de pastas
```
Projeto VR Software/
  backend/
    src/
      config/rabbit.js
      queues.js
      status-store.js
      services/
        publisher.service.js
        consumer.service.js
      controllers/
        notificacao.controller.js
        notificacao.controller.test.js   # teste unitário (Jest)
      routes/
        notificacao.routes.js
      server.js
    package.json
    .env               # NÃO versionar (use o env.example)
  frontend/
    src/app/
      core/notificacao.ts               # serviço HTTP
      pages/notificacao/
        notificacao.ts
        notificacao.component.html
        notificacao.component.scss
      app.routes.ts
      app.config.ts
    package.json
README.md
```

---

## Backend

### 1) Configuração (.env)
Crie `backend/.env` (exemplo):
```
AMQP_URL=amqps://USUARIO:SENHA@HOST/vhost
APP_NAME=vrsoftware
PORT=3000
```

### 2) Instalar e rodar
```bash
cd backend
npm install
npm run dev
# → API ouvindo em http://localhost:3000
# → Consumer iniciado.
```

### 3) Teste rápido (sem frontend)
Em outro terminal:
```bash
curl -X POST http://localhost:3000/api/notificar \
  -H "Content-Type: application/json" \
  -d '{"mensagemId":"abc-123","conteudoMensagem":"Olá!"}'

curl http://localhost:3000/api/notificacao/status/abc-123
# Esperado: AGUARDANDO_PROCESSAMENTO → depois PROCESSADO_SUCESSO ou FALHA_PROCESSAMENTO
```

### 4) Endpoints
- `POST /api/notificar`  
  **Body:** `{ mensagemId: string, conteudoMensagem: string }`  
  **Retorno:** `202 { mensagemId, received: true }`
- `GET /api/notificacao/status/:id`  
  **Retorno:** `{ mensagemId, status }`  
  **Status possíveis:** `AGUARDANDO_PROCESSAMENTO`, `PROCESSADO_SUCESSO`, `FALHA_PROCESSAMENTO`, `DESCONHECIDO`

### 5) Filas (nomes dinâmicos por APP_NAME)
- Entrada: `fila.notificacao.entrada.<APP_NAME>`  
- Status:  `fila.notificacao.status.<APP_NAME>`

### 6) Testes (unitário com Jest)
```bash
cd backend
npm test
```
Cobre:
- 400 quando falta `mensagemId`
- 400 quando falta `conteudoMensagem`
- 202 + chamada ao publisher quando válido  
> O RabbitMQ é **mockado** no teste unitário. Na execução normal (`npm run dev`), a app usa RabbitMQ real.

---

## Frontend (Angular 20 + Material)

### 1) Instalar e rodar
```bash
cd frontend
npm install
ng serve -o
```
A aplicação abre em `http://localhost:4200`.

### 2) Tela (Material)
- Toolbar “Notificações”
- Card com `mat-form-field` + `mat-input` e botão **Enviar**
- Lista com **ID**, **Mensagem**, **Status** (chip)
- Polling a cada **3s** chamando `GET /api/notificacao/status/:id`
- Snackbar ao enviar

---

## Decisões (resumo)
- **Polling** no frontend (mais simples e atende ao enunciado).  
- **Status em memória** no backend (Map) — suficiente para o teste.  
- Consumer simula 1–2s de “processamento” e **20%** de falha.  
- Teste **unitário** isola o RabbitMQ (mock).

## Dicas de troubleshooting
- **Erro de protocolo (`amq:`)** → troque para `amqp://` ou `amqps://` no `.env`.  
- **CORS/Portas** → backend usa `cors()` e roda na `3000`; frontend na `4200`.  
- **Ícones Material** → `src/index.html` inclui `<link>` para Google Material Icons (se desejar).

---