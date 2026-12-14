// passenger and baggage details
let validTicket = true;
let passportVerified = true;
let flightType = "International";
let baggageWeight = 35;          // kg
let hasProhibitedItems = false;
let beforeDeadline = true;

let baggageLimit = 0;
let validFlightType = true;
let extraWeight = 0;
let extraCharge = 0;
let baggageStatus = "";

// checking flight type
switch (flightType) {
    case "Domestic":
        baggageLimit = 20;
        break;
    case "International":
        baggageLimit = 30;
        break;
    default:
        validFlightType = false;   // neither Domestic nor International
}

// checking ticket
if (validTicket === true) {

    // checking passport
    if (passportVerified === true) {

        // checking deadline
        if (beforeDeadline === true) {

            // checking prohibited items
            if (hasProhibitedItems === false) {

                // checking valid flight type
                if (validFlightType === true) {

                    // checking extra weight
                    if (baggageWeight > baggageLimit) {
                        extraWeight = baggageWeight - baggageLimit;
                        extraCharge = extraWeight * 1000;
                        baggageStatus = "Baggage Accepted - Extra charge applied";
                    }
                    else {
                        baggageStatus = "Baggage Accepted - Within limit";
                    }

                }
                else {
                    baggageStatus = "Check-in Rejected - Invalid flight type";
                }

            }
            else {
                baggageStatus = "Baggage Rejected - Contains prohibited items";
            }

        }
        else {
            baggageStatus = "Check-in Rejected - Check-in deadline has passed";
        }

    }
    else {
        baggageStatus = "Check-in Rejected - Passport verification not complete";
    }

}
else {
    baggageStatus = "Check-in Rejected - Invalid ticket";
}

// final output
console.log("Flight Type:", flightType);
console.log("Baggage Status:", baggageStatus);
console.log("Extra Weight:", extraWeight, "kg");
console.log("Extra Charge: Rs.", extraCharge);