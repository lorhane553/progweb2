function isPrimo(num) {
    if (num <= 1) {
        return false;
    }
  
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false; 
        }
    }
    return true; 
}

const numeros = [2, 3, 5, 8, 11, 15, 17, 20, 23, 100];
let somaPrimos = 0;
let primosEncontrados = [];

for (let i = 0; i < numeros.length; i++) {
    const numero = numeros[i];
    if (isPrimo(numero)) {
        somaPrimos += numero;
        primosEncontrados.push(numero);
    }
}

console.log(`Números de entrada: [${numeros.join(', ')}]`);
console.log(`Números primos encontrados: [${primosEncontrados.join(', ')}]`);
console.log(`Soma dos números primos: ${somaPrimos}`);
