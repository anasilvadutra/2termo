const readline = require("readline-sync");
const num1 = readline.questionFloat("Digite o primeiro numero: ");
const num2 = readline.questionFloat("Digite o segundo numero: ");

const soma = num1 + num2;
const subtracao = num1 - num2;
const multiplicacao = num1 * num2;
const divisao = num2 !== 0 ? num1 / num2 : "Divisao por zero nao e permitida.";
const resto = num2 !== 0 ? num1 % num2 : "Divisao por zero nao e permitida.";

console.log(`Soma: ${soma}`);
console.log(`Subtração: ${subtracao}`);
console.log(`Multiplicação: ${multiplicacao}`);
console.log(`Divisão: ${divisao}`);
console.log(`Resto: ${resto}`);