// Importa o módulo HTTP nativo do Node.js
const http = require('http');

// Cria o servidor HTTP
const server = http.createServer((req, res) => {

    // Define o status da resposta como 200 (sucesso)
    // Também define o tipo do conteúdo como texto simples
    res.writeHead(200, {
        'Content-Type': 'text/plain; charset=utf-8'
    });

    // Envia a mensagem para o navegador
    // O res.end() finaliza a resposta do servidor
    res.end('Bem-vindo ao servidor nativo! Missão 1 concluída.');
});

// Define a porta onde o servidor vai funcionar
const PORT = 3000;

// Faz o servidor começar a escutar a porta 3000
server.listen(PORT, () => {

    // Mostra uma mensagem no terminal quando o servidor iniciar
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});