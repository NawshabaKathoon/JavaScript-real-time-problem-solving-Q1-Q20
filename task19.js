// order details
let materialType = "Cement";
let requiredQuantity = 100;
let availableQuantity = 150;
let supplierVerified = true;
let qualityCertificateApproved = true;
let deliveryVehicleAvailable = true;
let urgentDelivery = true;
let managerApproved = true;

let unitPrice = 0;
let validMaterial = true;
let totalCost = 0;
let orderStatus = "";

// checking material type
switch (materialType) {
    case "Cement":
        unitPrice = 2500;   
        break;
    case "Steel":
        unitPrice = 300;   
        break;
    case "Sand":
        unitPrice = 8000;  
        break;
    case "Bricks":
        unitPrice = 40;    
        break;
    default:
        validMaterial = false;   
}

// checking valid material
if (validMaterial === true) {

  // checking stock
    if (requiredQuantity <= availableQuantity) {

       // checking supplier
        if (supplierVerified === true) {

            // checking quality certificate
            if (qualityCertificateApproved === true) {

                // checking delivery vehicle
                if (deliveryVehicleAvailable === true) {

                   // checking manager approval
                    if (managerApproved === true) {

                        // all good - calculate the cost
                        totalCost = unitPrice * requiredQuantity;

                        // urgent delivery adds 15%
                        if (urgentDelivery === true) {
                            totalCost = totalCost + (totalCost * 0.15);
                        }

                        orderStatus = "Order Confirmed";
                    }
                    else {
                        orderStatus = "Order Rejected - Project manager has not approved";
                    }

                }
                else {
                    orderStatus = "Order Rejected - No delivery vehicle available";
                }

            }
            else {
                orderStatus = "Order Rejected - Quality certificate not approved";
            }

        }
        else {
            orderStatus = "Order Rejected - Supplier is not verified";
        }

    }
    else {
        orderStatus = "Order Rejected - Required quantity not available";
    }

}
else {
    orderStatus = "Order Rejected - Invalid material type";
}

// final output
console.log("Material:", materialType);
console.log("Order Status:", orderStatus);
console.log("Total Cost: Rs.", totalCost);