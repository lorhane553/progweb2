const calculadora = (num1, num2, operacao) => {
    switch (operacao) {
        case '+': return num1 + num2;
        case '-': return num1 - num2;
        case '*': return num1 * num2;
        case '/':
            return num2 === 0 ? "Divisão por zero não é permitida." : num1 / num2;
        default: return "Operação inválida.";
    }
};

console.log(`\n--- 3a) Calculadora (Simplificada) ---`);
console.log(`5 + 3 = ${calculadora(5, 3, '+')}`);
console.log(`10 / 2 = ${calculadora(10, 2, '/')}`);