/* FILE MODULE */

const hisob  = require("./hisob");
const Account = require("./account");

const result = hisob.kopaytrish(5,5);
console.log('natija:', result);

const result2 = hisob.bolish(560,40);
console.log('natija:', result2);

const result3 = hisob.ayrish(1256,347);
console.log('natija:', result3);

const result4 = hisob.qoshish(6578,8952);
console.log('natija:', result4);

console.log("=======================")

Account.tellMeAbountClass();
Account.tellMeTime();

console.log("=======================")

const myAccount = new Account('Joseph', 500000, 26082006);
myAccount.checkBalance();
console.log("=======================")
myAccount.makeDeposit(250000);
console.log("=======================")
myAccount.getDetails();
console.log("=======================")
myAccount.withdrawMoney(700000)
console.log("=======================")


// console.log(require("module").wrapper)