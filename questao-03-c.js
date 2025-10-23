const fatorialRecursivo = (n) => {
    
    return (n === 0 || n === 1) ? 1 : n * fatorialRecursivo(n - 1);
};

console.log(`\n--- 3c) Fatorial Recursivo (Conciso) ---`);
console.log(`Fatorial de 5: ${fatorialRecursivo(5)}`); 