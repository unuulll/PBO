class BankAccount {
    constructor (nama_owner, balance) {
        this.nama_owner = nama_owner;
        this.balance = balance;

    }
    deposit (){
        return `${this.nama_owner} saldo awal ${this.balance}`;
    }
}

let bankaccount = new BankAccount("Yoga", 1200000);
console.log(bankaccount.deposit());