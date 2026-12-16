readline = require("readline-sync");
const valorCompra = readline.questionFloat("Digite o valor da compra: ");

let desconto = 0;

if (valorCompra < 100) {
    desconto = 0;
} else if (valorCompra < 300) {
    desconto = 0.05;
} else if (valorCompra < 500) {
    desconto = 0.10;
} else {
    desconto = 0.15;
}

const valorDesconto = valorCompra * desconto;
const valorTotal = valorCompra - valorDesconto;

console.log(`Valor original: ${valorCompra}`);
console.log(`Desconto: ${valorDesconto}`);
console.log(`Total: ${valorTotal}`);