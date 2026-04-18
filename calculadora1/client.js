const readline = require('readline-sync');
const http = require('http');

const operacao = readline.question(
  'Escolha a operação (soma, subtracao, multiplicacao, divisao, potencia, resto): '
);

const a = readline.questionFloat('Digite o primeiro número: ');
const b = readline.questionFloat('Digite o segundo número: ');

const options = {
  hostname: 'localhost',
  port: 3000,
  path: `/${operacao}?a=${a}&b=${b}`,
  method: 'GET'
};

const req = http.request(options, res => {
  let data = '';

  res.on('data', chunk => {
    data += chunk;
  });

  res.on('end', () => {
    const resposta = JSON.parse(data);
    console.log(`\nResultado: ${resposta.resultado}`);
  });
});

req.on('error', error => {
  console.error('Erro ao conectar com o servidor:', error.message);
  console.error('Verifique se o servidor está rodando com: node server.js');
});

req.end();
