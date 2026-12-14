// crop details
let cropType = "Rice";
let quantity = 100;
let cropGrade = "A";
let highMoisture = false;
let lowMarketDemand = true;

let pricePerKg = 0;
let gradeRate = 0;
let validCrop = true;
let validGrade = true;

let totalAmount = 0;
let gradeAmount = 0;
let moistureDeduction = 0;
let demandDeduction = 0;
let finalAmount = 0;

// checking crop type
switch (cropType) {
    case "Rice":
        pricePerKg = 150;
        break;
    case "Corn":
        pricePerKg = 100;
        break;
    case "Vegetables":
        pricePerKg = 80;
        break;
    default:
        validCrop = false;   // crop not in the list
}

// checking grade
switch (cropGrade) {
    case "A":
        gradeRate = 0.20;    // 20% additional price
        break;
    case "B":
        gradeRate = 0;       // normal price
        break;
    case "C":
        gradeRate = -0.20;   // 20% price reduction
        break;
    default:
        validGrade = false;  // grade not in the list
}

// checking valid crop type
if (validCrop === true) {

    // checking valid grade
    if (validGrade === true) {

        // quantity must be more than zero
        if (quantity > 0) {

            // calculate the base amount
            totalAmount = pricePerKg * quantity;

            // adding grade amount (A +, B same, C -)
            gradeAmount = totalAmount * gradeRate;
            totalAmount = totalAmount + gradeAmount;

            // checking moisture (5% off)
            if (highMoisture === true) {
                moistureDeduction = totalAmount * 0.05;
                totalAmount = totalAmount - moistureDeduction;
            }

             // checking market demand (10% off)
            if (lowMarketDemand === true) {
                demandDeduction = totalAmount * 0.10;
                totalAmount = totalAmount - demandDeduction;
            }

            finalAmount = totalAmount;

            // final output
            console.log("Crop Type:", cropType);
            console.log("Grade:", cropGrade);
            console.log("Quantity:", quantity, "kg");
            console.log("Price Per Kg: Rs.", pricePerKg);
            console.log("Grade Adjustment: Rs.", gradeAmount);
            console.log("Moisture Deduction: Rs.", moistureDeduction);
            console.log("Demand Deduction: Rs.", demandDeduction);
            console.log("Final Amount Payable to Farmer: Rs.", finalAmount);

        }
        else {
            console.log("Invalid Quantity - Must be more than zero");
        }

    }
    else {
        console.log("Invalid Crop Grade");
    }

}
else {
    console.log("Invalid Crop Type");
}