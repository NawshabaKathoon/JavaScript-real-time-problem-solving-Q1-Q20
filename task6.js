// vehicle details
let vehicleType = "Car";
let engineProblem = true;
let sparePartsRequired = true;
let warrantyValid = true;

let serviceCharge = 0;
let validVehicle = true;
let repairCharge = 0;
let warrantyDiscount = 0;
let finalServiceCost = 0;

 // checking vehicle type
switch (vehicleType) {
    case "Car":
        serviceCharge = 5000;
        break;
    case "Bike":
        serviceCharge = 2000;
        break;
    case "Van":
        serviceCharge = 7000;
        break;
    default:
        validVehicle = false;   // vehicle type not in the list
}

// only calculate if the vehicle type is valid
if (validVehicle === true) {

    // engine problem adds Rs. 3,000
    if (engineProblem === true) {
        repairCharge = repairCharge + 3000;
    }

    // spare parts add Rs. 2,000
    if (sparePartsRequired === true) {
        repairCharge = repairCharge + 2000;
    }

    // checking warranty
    if (warrantyValid === true) {
        warrantyDiscount = repairCharge;
    }

    // final cost
    finalServiceCost = serviceCharge + repairCharge - warrantyDiscount;

    // final output
    console.log("Vehicle Type:", vehicleType);
    console.log("Basic Service Charge: Rs.", serviceCharge);
    console.log("Repair Charge: Rs.", repairCharge);
    console.log("Warranty Discount: Rs.", warrantyDiscount);
    console.log("Final Service Cost: Rs.", finalServiceCost);

}
else {
    console.log("Invalid Vehicle Type - Only Car, Bike, or Van accepted");
}