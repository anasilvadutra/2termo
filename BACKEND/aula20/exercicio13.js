const produto = {
    id: 1,
    nome: "Mouse",
    preco: 89.90,
    quantidade: 10
};
console.log(`Produto: ${produto.nome}`);
console.log(`Preço: R$ ${produto.preco.toFixed(2)}`);
console.log(`Quantidade: ${produto.quantidade}`);
console.log(`Valor em estoque: R$ ${ (produto.preco * produto.quantidade).toFixed(2) }`);