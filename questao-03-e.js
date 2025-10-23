const calcularValorTotal = (valorUnitario, quantidade, desconto = 0) => {
    const subtotal = valorUnitario * quantidade;
    
    return subtotal * (1 - desconto);
};

console.log(`\n--- 3e) Valor Total c/ Desconto (Padrão) ---`);

console.log(`Compra c/ 10% desc: R$ ${calcularValorTotal(100, 2, 0.10).toFixed(2)}`); 

console.log(`Compra s/ desc: R$ ${calcularValorTotal(50, 4).toFixed(2)}`); 