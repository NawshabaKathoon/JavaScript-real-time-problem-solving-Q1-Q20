// passenger details and ticket info
let passengerAge = 10;
let ticketPrice = 1000;
let availableSeats = 5;
let travelDateValid = true;

let finalPrice = 0;
let bookingStatus = "";

// checking seats
if (availableSeats > 0) {

    // checking travel date
    if (travelDateValid === true) {

        // below 5 - free ticket
        if (passengerAge < 5) {
            finalPrice = 0;   
            bookingStatus = "Booking Confirmed - Free Ticket";
        }

         // 5 to 12 - half ticket
        else if (passengerAge <= 12) {
            finalPrice = ticketPrice * 0.5;
            bookingStatus = "Booking Confirmed - Half Ticket";
        }

         // above 12 - full ticket
        else {
            finalPrice = ticketPrice;
            bookingStatus = "Booking Confirmed - Full Ticket";
        }

    }
    else {
        bookingStatus = "Invalid Travel Date";
    }

}
else {
    bookingStatus = "No Seats Available";
}

console.log("Final Price: Rs.", finalPrice);
console.log("Booking Status:", bookingStatus);


 