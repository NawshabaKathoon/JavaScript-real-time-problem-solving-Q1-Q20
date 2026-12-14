// wallet and transaction details
let walletActive = true;
let pinCorrect = true;
let incorrectPinAttempts = 0;      // wrong PIN attempts so far
let transactionAmount = 60000;
let otpCorrect = true;
let walletBalance = 100000;
let dailyLimit = 200000;
let todayTransactionTotal = 50000; // amount already sent today

let transactionStatus = "";

// checking wallet active
if (walletActive === true) {

   // 3 wrong tries? wallet blocked
    if (incorrectPinAttempts >= 3) {
        transactionStatus = "Failed - Wallet is temporarily blocked";
    }

    // checking PIN
    else if (pinCorrect === true) {

       // checking OTP (above 50,000)
        if (transactionAmount > 50000 && otpCorrect === false) {
            transactionStatus = "Failed - Incorrect OTP";
        }

        // checking balance
        else if (transactionAmount > walletBalance) {
            transactionStatus = "Failed - Insufficient balance";
        }

        // checking daily limit
        else if (todayTransactionTotal + transactionAmount > dailyLimit) {
            transactionStatus = "Failed - Daily transaction limit exceeded";
        }

        // all ok - deduct from balance
        else {
            walletBalance = walletBalance - transactionAmount;
            transactionStatus = "Transaction Successful";
        }

    }

    // wrong PIN - add 1 attempt
    else {
        incorrectPinAttempts = incorrectPinAttempts + 1;

        // 3 tries now? block it
        if (incorrectPinAttempts >= 3) {
            transactionStatus = "Failed - Wallet temporarily blocked after 3 incorrect PIN attempts";
        }
        else {
            transactionStatus = "Failed - Incorrect PIN. Attempts left: " + (3 - incorrectPinAttempts);
        }
    }

}
else {
    transactionStatus = "Failed - Wallet is not active";
}

	// final output
console.log("Transaction Status:", transactionStatus);
console.log("Remaining Balance: Rs.", walletBalance);