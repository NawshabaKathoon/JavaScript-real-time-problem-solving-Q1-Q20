// customer details
let ticketCategory = "Gold";
let ticketQuantity = 3;
let customerAge = 25;
let ticketsAvailable = true;

let ticketPrice = 0;
let validCategory = true;
let totalAmount = 0;
let discount = 0;
let finalAmount = 0;
let bookingStatus = "";

// checking ticket category
switch (ticketCategory) {
    case "Silver":
        ticketPrice = 2000;
        break;
    case "Gold":
        ticketPrice = 5000;
        break;
    case "Platinum":
        ticketPrice = 10000;
        break;
    case "VIP":
        ticketPrice = 15000;
        break;
    default:
        validCategory = false;   // category not in the list
}

// checking valid category
if (validCategory === true) {

    // check if tickets are available
    if (ticketsAvailable === true) {

        // checking quantity (1 to 5)
        if (ticketQuantity > 0 && ticketQuantity <= 5) {

            // checking VIP age (18+)
            if (ticketCategory === "VIP" && customerAge < 18) {
                bookingStatus = "Booking Rejected - VIP Ticket Requires Minimum Age 18";
            }
            else {

                // calculate the total amount
                totalAmount = ticketPrice * ticketQuantity;

                 // checking discount (3+ tickets = 5% off)
                if (ticketQuantity >= 3) {
                    discount = totalAmount * 0.05;
                }

                // final amount after discount
                finalAmount = totalAmount - discount;

                bookingStatus = "Booking Confirmed";
            }

        }
        else {
            bookingStatus = "Booking Rejected - Quantity must be between 1 and 5 tickets";
        }

    }
    else {
        bookingStatus = "Booking Rejected - Tickets Not Available";
    }

}
else {
    bookingStatus = "Booking Rejected - Invalid Ticket Category";
}

// final output
console.log("Ticket Category:", ticketCategory);
console.log("Ticket Quantity:", ticketQuantity);
console.log("Total Amount: Rs.", totalAmount);
console.log("Discount: Rs.", discount);
console.log("Final Amount: Rs.", finalAmount);
console.log("Booking Status:", bookingStatus);