// vehicle details
let vehicleAge = 7;
let previousAccident = true;
let noClaimBonus = false;
let documentsValid = true;

let basePremium = 0;
let accidentCharge = 0;
let bonusDiscount = 0;
let finalPremium = 0;
let renewalStatus = "";

// checking documents
if (documentsValid === true) {

    // checking vehicle age
    if (vehicleAge < 5) {
        basePremium = 10000;
    }
    else if (vehicleAge <= 10) {
        basePremium = 15000;
    }
    else {
        basePremium = 20000;
    }

    // previous accident
    if (previousAccident === true) {
        accidentCharge = basePremium * 0.15;
    }

    // no-claim bonus
    if (noClaimBonus === true) {
        bonusDiscount = (basePremium + accidentCharge) * 0.10;
    }

    // final premium
    finalPremium = basePremium + accidentCharge - bonusDiscount;

    renewalStatus = "Insurance Renewal Successful";

}
else {
    renewalStatus = "Renewal Rejected - Documents Expired";
}

// final output
console.log("Base Premium: Rs.", basePremium);
console.log("Accident Charge: Rs.", accidentCharge);
console.log("Bonus Discount: Rs.", bonusDiscount);
console.log("Final Premium: Rs.", finalPremium);
console.log("Renewal Status:", renewalStatus);