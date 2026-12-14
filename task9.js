// customer details
let membershipPlan = "Monthly";
let personalTrainer = true;
let lockerFacility = false;
let paymentSuccessful = true;
let activeMembership = false;

let membershipAmount = 0;
let validPlan = true;
let trainerCharge = 0;
let lockerCharge = 0;
let finalAmount = 0;
let membershipType = "";

// checking membership plan
switch (membershipPlan) {
    case "Monthly":
        membershipAmount = 3000;
        break;
    case "Quarterly":
        membershipAmount = 8000;
        break;
    case "Annual":
        membershipAmount = 25000;
        break;
    default:
        validPlan = false;   // plan not in the list
}

// first, check if the plan is valid
if (validPlan === true) {

    // personal trainer adds Rs. 5,000
    if (personalTrainer === true) {
        trainerCharge = 5000;
    }

    // locker facility adds Rs. 1,000
    if (lockerFacility === true) {
        lockerCharge = 1000;
    }

    // calculate the final amount
    finalAmount = membershipAmount + trainerCharge + lockerCharge;

     // checking payment
    if (paymentSuccessful === true) {

        // checking renewal or new membership
        if (activeMembership === true) {
            membershipType = "Membership Renewal";
        }
        else {
            membershipType = "New Membership";
        }

        // final output
        console.log("Membership Plan:", membershipPlan);
        console.log("Membership Type:", membershipType);
        console.log("Plan Amount: Rs.", membershipAmount);
        console.log("Trainer Charge: Rs.", trainerCharge);
        console.log("Locker Charge: Rs.", lockerCharge);
        console.log("Final Amount: Rs.", finalAmount);
        console.log("Status: Payment Successful - Membership Activated");

    }
    else {
        console.log("Amount Due: Rs.", finalAmount);
        console.log("Status: Payment Failed - Membership Not Activated");
    }

}
else {
    console.log("Invalid Membership Plan");
}