const moment = require('moment');

class Account {
    #amount;
    #account_id;

    constructor(name, amount, account_id){
        this.name = name;
        this.#amount = amount;
        this.#account_id = account_id;
    }

    checkBalance(){
        console.log(`Sizning hisobingizdagi qoldiq: $${this.#amount}`);
    }

    withdrawMoney(amount){
        if(this.#amount > amount){
            this.#amount -= amount;
            console.log(` Sizning hisobingizdan $${amount} yechildi va qoldiq: $${this.#amount}`);
        }else{
            console.log(`Sizning hisobingizda yetarlicha pul mavjud emas $${this.#amount}`);
        }
    }

    makeDeposit(depositAmount){
        this.#amount+=depositAmount;
        console.log(`Hisbimgiz to'ldirildi, balans: $${this.#amount}`);
    }

    getDetails(){
        console.log(`Assalom aleykum ${this.name}! Sizning hisobingiz $${this.#amount} ga teng!  `);
        console.log('Sizning hisob raqamingiz:', this.#account_id);
    }

    static tellMeAbountClass(){
        console.log("Bu class accountlarni yaratishda foydalaniladi!");
    }

    static tellMeTime(){
        console.log(`Hozirgi vaqt: ${moment().format("YYYY MM DD HH:mm:ss")}`)
    }

}

module.exports = Account;

// module.exports yordamida biz ozimiz qurgan fileni export qila olamiz, yani boshqa file lardi ichida chaqirib ishlata olamiz