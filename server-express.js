// Importa o framework Express
const express = require('express');

// Cria a aplicação Express
const app = express();

// Define a porta do servidor
const PORT = 8080;

// ROTA PRINCIPAL (/)
// Quando alguém acessar "/", essa rota será executada
app.get('/', (req, res) => {

    // O res.send() envia uma resposta de forma simples no Express
    res.send('Bem-vindo ao servidor com Express!');
});

// ROTA /perfil
// Essa rota retorna informações em formato JSON
app.get('/perfil', (req, res) => {

    // O res.json() envia um objeto JSON automaticamente
    res.json({
        nome: 'Ana Almeida',
        turma: 'Desenvolvimento Web'
    });
});

// ROTA 404
// Esse código captura qualquer rota que não existe
app.use((req, res) => {

    // Define o status 404 e envia mensagem de erro
    res.status(404).send('Ops! Caminho não encontrado.');
});

// Faz o servidor iniciar
app.listen(PORT, () => {

    // Mostra mensagem no terminal
    console.log(`Servidor Express rodando em http://localhost:${PORT}`);
});