const moment = require('moment');


class Account {
    #amount;
    #account_id;

    constructor(name , amount , account_id) {
        this.name = name;
        this.#amount = amount;
        this.#account_id= account_id;
    }
    telMeBalance() {
        console.log(` your balance is:,${this.#amount}`);
        return this.#amount;

    }

    withdrawMoney(amount) {
        if(this.#amount>amount) {
            this.#amount-= amount;
            console.log(`Hisobdan ${amount} yechildi va qoldiq ${this.#amount}`);
        }
        else{
            console.log(`you don't have enough money , ${this.#amount}`)
        }
    }

    makeDeposit(amount) {
        this.#amount += amount;
        console.log(`hisobingiz to'ldirildi , new Balance: ${this.#amount}`);
    }
    giveDetails() {
        console.log(`Hi ${this.name} , your balance is ${this.#amount}$`);
        console.log('your account', this.#account_id);
    }
    static tellMeAboutClass() {
        console.log("bu class yasash uchun hizmat qiladi ")
    }
    static tellMeTime() {
        console.log(`current time is${moment().format('YYYY MM DD HH:mm:ss')}`)
    }
}



module.exports = Account;