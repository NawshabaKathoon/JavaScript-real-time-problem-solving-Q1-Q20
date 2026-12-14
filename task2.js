// water usage details
let waterUnits = 25;
let totalBill = 0;

// zero or negative usage is invalid
if (waterUnits <= 0) {
    console.log("Invalid Water Usage - Units must be more than 0");
}

else {

    // first 10 units - Rs. 20 per unit
    if (waterUnits <= 10) {
        totalBill = waterUnits * 20;
    }

    // next 10 units (11-20) - Rs. 30 per unit
    else if (waterUnits <= 20) {
        totalBill = (10 * 20) + ((waterUnits - 10) * 30);
    }

    // next 20 units (21-40) - Rs. 40 per unit
    else if (waterUnits <= 40) {
        totalBill = (10 * 20) + (10 * 30) + ((waterUnits - 20) * 40);
    }

    // above 40 units - Rs. 50 per unit
    else {
        totalBill = (10 * 20) + (10 * 30) + (20 * 40) + ((waterUnits - 40) * 50);
    }

    // final output
    console.log("Water Units Used:", waterUnits);
    console.log("Total Water Bill: Rs.", totalBill);
}