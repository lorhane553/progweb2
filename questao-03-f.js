const contaBancaria = {
    
    saldo: 500.00,
    numeroConta: "7890-Z",


    informarSaldo() {
        console.log(`[${this.numeroConta}] Saldo: R$ ${this.saldo.toFixed(2)}`);
    },

    depositar(valor) {
        if (valor > 0) {
            this.saldo += valor;
            console.log(`+ Depósito de R$ ${valor.toFixed(2)}.`);
        }
        this.informarSaldo();
    },

    sacar(valor) {
        if (valor > 0 && this.saldo >= valor) {
            this.saldo -= valor;
            console.log(`- Saque de R$ ${valor.toFixed(2)}.`);
        } else if (this.saldo < valor) {
            console.log(`! Erro: Saldo insuficiente para R$ ${valor.toFixed(2)}.`);
        }
        this.informarSaldo();
    }
};

contaBancaria.informarSaldo(); 
contaBancaria.depositar(150.50);
contaBancaria.sacar(200.00);
contaBancaria.sacar(5000.00); 