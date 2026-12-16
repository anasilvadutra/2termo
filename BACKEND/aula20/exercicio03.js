const readline = require("readline-sync");
const nomeProduto = readline.question("Digite o nome do produto: ");
const precoUnitario = readline.questionFloat("Digite o preco unitario: ");
const quantidade = readline.questionInt("Digite a quantidade do produto: ");

const valorTotal = precoUnitario * quantidade;

console.log(`Produto: ${nomeProduto}`);
console.log(`Preco unitário: ${precoUnitario}`);
console.log(`Quantidade: ${quantidade}`);
console.log(`Valor total da compra: ${valorTotal}`);