// product details
let productInStock = true;
let qualityPassed = true;
let packagingCompleted = true;
let addressVerified = true;
let fragileProduct = true;
let specialPackaging = true;

let dispatchStatus = "";

// checking stock
if (productInStock === true) {

    // checking quality
    if (qualityPassed === true) {

        // checking packaging
        if (packagingCompleted === true) {

            // checking address
            if (addressVerified === true) {

                // checking fragile product
                if (fragileProduct === true) {

                    if (specialPackaging === true) {
                        dispatchStatus = "Dispatch Confirmed";
                    }
                    else {
                        dispatchStatus = "Special Packaging Required";
                    }

                }
                else {
                    dispatchStatus = "Dispatch Confirmed";
                }

            }
            else {
                dispatchStatus = "Address Not Verified";
            }

        }
        else {
            dispatchStatus = "Packaging Not Completed";
        }

    }
    else {
        dispatchStatus = "Quality Inspection Failed";
    }

}
else {
    dispatchStatus = "Product Out of Stock";
}

// final output
console.log("Dispatch Status:", dispatchStatus);