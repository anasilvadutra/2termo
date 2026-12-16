const readline = require("readline-sync");
const maxTentativas = 3;
let tentativas = 0;
let loginSucesso = false;

while (tentativas < maxTentativas && !loginSucesso) {
    const usuario = readline.question("Digite o nome de usuario: ");
    const senha = readline.question("Digite a senha: ");

    if (usuario === "admin" && senha === "1234") {
        console.log("Login realizado com sucesso!");
        loginSucesso = true;
    } else {
        console.log("Credenciais invalidas. Tente novamente.");
        tentativas++;
    }
}

if (!loginSucesso) {
    console.log("Acesso bloqueado apos tres tentativas incorretas.");
}