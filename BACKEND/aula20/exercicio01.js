const readline = require("readline-sync");
const nome = readline.question("Nome: ");
const idade = readline.question("Idade: ");
const Cidade = readline.question("Cidade: ");

console.log(`Nome: ${nome} | idade: ${idade} | Cidade:  ${Cidade}`);
console.log(`ola ${nome}, você tem ${idade} anos e mora em ${Cidade}`);
