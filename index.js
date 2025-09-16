// const calculate = require('./hisob.js');

// const Mult_result = calculate.kopaytirish(3,4);
// console.log(Mult_result)

// console.log("############################################################")


// const Plus_result = calculate.plus(10,45);
// console.log(Plus_result)


// const Min_result = calculate.minus(3,4);
// console.log(Min_result)

// const Bolish_result = calculate.bolish(3,4);
// console.log(Bolish_result)


// console.log(require("module").wrapper);
// const moment = require("moment");

const Account= require("./account");
Account.tellMeAboutClass();
Account.tellMeTime();
console.log("############################################")


const myAccount = new Account('Martin' , 2000 , 2384795831798357);
// myAccount.giveDetails();

// myAccount.makeDeposit(33333333333333333);

myAccount.withdrawMoney(30);
myAccount.giveDetails();
