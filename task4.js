// package details
let packageWeight = 3;
let internationalDelivery = true;
let restrictedItem = false;

let weightCharge = 0;
let internationalCharge = 0;
let courierCharge = 0;

// restricted items are rejected first
if (restrictedItem === true) {
    console.log("Delivery Rejected - Restricted Item");
}

// weight must be more than zero
else if (packageWeight <= 0) {
    console.log("Invalid Package Weight - Must be more than 0 kg");
}

else {

    // up to 1 kg
    if (packageWeight <= 1) {
        weightCharge = 200;
    }

    // above 1 kg up to 5 kg
    else if (packageWeight <= 5) {
        weightCharge = 500;
    }

    // above 5 kg up to 10 kg
    else if (packageWeight <= 10) {
        weightCharge = 1000;
    }

    // above 10 kg
    else {
        weightCharge = 1500;
    }

    // international delivery adds Rs. 2,000
    if (internationalDelivery === true) {
        internationalCharge = 2000;
    }

    // final courier charge
    courierCharge = weightCharge + internationalCharge;

    // final output
    console.log("Package Weight:", packageWeight, "kg");
    console.log("Weight Charge: Rs.", weightCharge);
    console.log("International Charge: Rs.", internationalCharge);
    console.log("Total Courier Charge: Rs.", courierCharge);
}