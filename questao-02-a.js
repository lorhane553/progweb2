const valorEmReais = 500; 
const cotacaoDolar = 5.15; 

const valorEmDolares = valorEmReais / cotacaoDolar;

console.log(`Valor em R$: R$ ${valorEmReais.toFixed(2)}`);
console.log(`Cotação do Dólar: R$ ${cotacaoDolar.toFixed(2)} por US$`);
console.log(`Valor em Dólar: US$ ${valorEmDolares.toFixed(2)}`);

