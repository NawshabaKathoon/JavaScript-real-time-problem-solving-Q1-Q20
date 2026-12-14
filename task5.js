// customer details
let numberOfPeople = 4;
let tableAvailable = true;
let reservationTimeValid = true;

let tableType = "";
let reservationStatus = "";

// checking number of people (min 1)
if (numberOfPeople >= 1) {

    // 1 to 2 ppl - small table
    if (numberOfPeople <= 2) {
        tableType = "Small Table";
    }

    // 3 to 5 ppl - medium table
    else if (numberOfPeople <= 5) {
        tableType = "Medium Table";
    }

    // 6 to 10 ppl - large table
    else if (numberOfPeople <= 10) {
        tableType = "Large Table";
    }

    // more than 10 ppl - group reservation
    else {
        tableType = "Group Reservation";
    }

    // checking table availability
    if (tableAvailable === true) {

        // checking working hours
        if (reservationTimeValid === true) {
            reservationStatus = "Reservation Confirmed";
        }
        else {
            reservationStatus = "Reservation Rejected - Time is outside working hours";
        }

    }
    else {
        reservationStatus = "Reservation Rejected - " + tableType + " Not Available";
    }

    // final output
    console.log("Number of People:", numberOfPeople);
    console.log("Table Type:", tableType);
    console.log("Reservation Status:", reservationStatus);

}
else {
    console.log("Invalid Number of People - Must be at least 1");
}