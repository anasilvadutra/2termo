const readline = require("readline-sync");
const nomeAluno = readline.question("Digite o nome do aluno: ");
const nota1 = readline.questionFloat("Digite a primeira nota (0 a 100): ");
const nota2 = readline.questionFloat("Digite a segunda nota (0 a 100): ");
const nota3 = readline.questionFloat("Digite a terceira nota (0 a 100): ");
const nota4 = readline.questionFloat("Digite a quarta nota (0 a 100): ");

const media = (nota1 + nota2 + nota3 + nota4) / 4;

console.log(`Aluno: ${nomeAluno}`);
console.log(`Média: ${media.toFixed(2)}`);