// parking details
let parkingHours = 5;
let parkingAreaFull = false;
let ticketLost = true;

let parkingFee = 0;
let lostTicketFine = 0;
let totalFee = 0;

// parking area full - no entry
if (parkingAreaFull === true) {
    console.log("Parking Area is Full - No Entry");
}

// parking hours must be more than zero
else if (parkingHours <= 0) {
    console.log("Invalid Parking Hours - Must be more than 0");
}

else {

    // first hour costs Rs. 100
    if (parkingHours <= 1) {
        parkingFee = 100;
    }

    // next 2 hours - Rs. 50 per hour
    else if (parkingHours <= 3) {
        parkingFee = 100 + ((parkingHours - 1) * 50);
    }

    // after 3 hours - Rs. 30 per additional hour
    else {
        parkingFee = 100 + (2 * 50) + ((parkingHours - 3) * 30);
    }

    // lost ticket? then add Rs. 1,000 fine 
    if (ticketLost === true) {
        lostTicketFine = 1000;
    }

    // total fee
    totalFee = parkingFee + lostTicketFine;

    // final output
    console.log("Parking Hours:", parkingHours);
    console.log("Parking Fee: Rs.", parkingFee);
    console.log("Lost Ticket Fine: Rs.", lostTicketFine);
    console.log("Total Parking Fee: Rs.", totalFee);
}