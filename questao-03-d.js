const obterNumerosImpares = (arrayDeNumeros) => {
    
    return arrayDeNumeros.filter(numero => numero % 2 !== 0);
};

const nums = [1, 2, 3, 4, 5, 6, 7];
const impares = obterNumerosImpares(nums);

console.log(`\n--- 3d) Ímpares (Simplificada - Filter) ---`);
console.log(`Array de Ímpares: [${impares.join(', ')}]`); 