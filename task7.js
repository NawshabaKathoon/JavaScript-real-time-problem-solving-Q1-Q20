// student details
let membershipActive = true;
let membershipType = "Basic";
let borrowedBooks = 1;
let hasOverdueBooks = false;
let bookAvailable = true;

let maxBooksAllowed = 0;
let validType = true;
let issueStatus = "";

// checking membership type
switch (membershipType) {
    case "Basic":
        maxBooksAllowed = 2;
        break;
    case "Premium":
        maxBooksAllowed = 5;
        break;
    case "Gold":
        maxBooksAllowed = 10;
        break;
    default:
        validType = false;   // membership type not in the list
}

// checking membership active
if (membershipActive === true) {

    // checking the membership type is valid
    if (validType === true) {

      // checking borrowing limit
        if (borrowedBooks < maxBooksAllowed) {

            // checking overdue books
            if (hasOverdueBooks === false) {

                 // checking book available
                if (bookAvailable === true) {
                    issueStatus = "Book Issued Successfully";
                }
                else {
                    issueStatus = "Cannot Issue - Book Not Available";
                }

            }
            else {
                issueStatus = "Cannot Issue - Overdue Books Found";
            }

        }
        else {
            issueStatus = "Cannot Issue - Borrowing Limit Reached";
        }

    }
    else {
        issueStatus = "Cannot Issue - Invalid Membership Type";
    }

}
else {
    issueStatus = "Cannot Issue - Membership is Inactive";
}

// final output
console.log("Membership Type:", membershipType);
console.log("Maximum Books Allowed:", maxBooksAllowed);
console.log("Borrowed Books:", borrowedBooks);
console.log("Issue Status:", issueStatus);