const calcularProdutorio = (...numeros) => {

    return numeros.reduce((prod, num) => prod * num, 1);
};

console.log(`\n--- 3b) Produtório (Simplificada - Reduce) ---`);
console.log(`Produtório de (2, 3, 4): ${calcularProdutorio(2, 3, 4)}`); // 24