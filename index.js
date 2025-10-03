const express = require('express');
const bodyParser = require('body-parser');
const path = require('path');

const app = express();
const PORTA = process.env.PORTA || 3000;

// Simula bancos de dados simples na memória
let estoque = [];
let rotas = [];

// Configura o middleware para servir arquivos estáticos da pasta `public`
// Esta linha deve vir antes de todas as outras rotas.
app.use(express.static(path.join(__dirname, 'public')));

// Middleware para processar dados de formulário enviados pelo HTML
app.use(bodyParser.urlencoded({ extended: true }));

// Rota principal que serve o arquivo `index.html`
app.get('/', (requisicao, resposta) => {
    resposta.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Rota para a página de dashboard
app.get('/dashboard', (requisicao, resposta) => {
    resposta.sendFile(path.join(__dirname, 'public', 'dashboard.html'));
});

// Rota para a página de cadastro de rotas
app.get('/cadastrar-rota', (requisicao, resposta) => {
    resposta.sendFile(path.join(__dirname, 'public', 'cadastrar-rota.html'));
});

// Rota para a página de gerenciamento de rotas
app.get('/gerenciar-rotas', (requisicao, resposta) => {
    resposta.sendFile(path.join(__dirname, 'public', 'gerenciar-rotas.html'));
});

// Rota para adicionar um novo item ao estoque
app.post('/adicionar', (requisicao, resposta) => {
    const { material, quantidade } = requisicao.body;
    
    if (material && quantidade) {
        estoque.push({ material, quantidade: parseInt(quantidade), data: new Date() });
        console.log('Novo item adicionado ao estoque:', estoque);
        resposta.redirect('/dashboard');
    } else {
        resposta.status(400).send('Dados inválidos. Por favor, preencha todos os campos.');
    }
});

// Rota para adicionar uma nova rota de logística
app.post('/adicionar-rota', (requisicao, resposta) => {
    const { origem, destino, material } = requisicao.body;
    
    if (origem && destino && material) {
        rotas.push({ origem, destino, material, status: 'Em andamento', data: new Date() });
        console.log('Nova rota adicionada:', rotas);
        resposta.redirect('/gerenciar-rotas');
    } else {
        resposta.status(400).send('Dados inválidos. Por favor, preencha todos os campos.');
    }
});

// Rota para exibir os dados do estoque em formato JSON
app.get('/estoque', (requisicao, resposta) => {
    resposta.json(estoque);
});

// Rota para exibir os dados das rotas em formato JSON
app.get('/rotas', (requisicao, resposta) => {
    resposta.json(rotas);
});

// Inicia o servidor para escutar as requisições na porta definida
app.listen(PORTA, () => {
    console.log(`Servidor rodando em http://localhost:${PORTA}`);
});