
// student transport details
let admissionActive = true;
let pickupLocationValid = true;
let routeAvailable = true;
let seatAvailable = true;
let transportFeePaid = true;
let pickupPointAssigned = true;

let registrationStatus = "";

// checking admission
if (admissionActive === true) {

    // checking pickup location
    if (pickupLocationValid === true) {

        // checking route
        if (routeAvailable === true) {

            // checking bus seat
            if (seatAvailable === true) {

                // checking transport fee
                if (transportFeePaid === true) {

                    // checking pickup point
                    if (pickupPointAssigned === true) {
                        registrationStatus = "Transport Registration Confirmed";
                    }
                    else {
                        registrationStatus = "Pickup Point Not Assigned";
                    }

                }
                else {
                    registrationStatus = "Transport Fee Not Paid";
                }

            }
            else {
                registrationStatus = "No Bus Seat Available";
            }

        }
        else {
            registrationStatus = "Selected Route Not Available";
        }

    }
    else {
        registrationStatus = "Pickup Location Outside Service Area";
    }

}
else {
    registrationStatus = "School Admission Not Active";
}

// final output
console.log("Registration Status:", registrationStatus);
