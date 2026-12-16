const readline = require("readline-sync");
const nome = readline.question("Digite o nome do aluno: ");
const media = readline.questionFloat("Digite a media do aluno (0 a 100): ");

if (media >= 70 && media <= 100) {
    console.log(`Aluno: ${nome}`);
    console.log("Situacao: Aprovado");
} else if (media >= 50 && media < 70) {
    console.log(`Aluno: ${nome}`);
    console.log("Situacao: Recuperação");
} else if (media >= 0 && media < 50) {
    console.log(`Aluno: ${nome}`);
    console.log("Situacao: Reprovado");
} else {
    console.log("Nota invalida. Por favor, digite uma nota entre 0 e 100.");
}