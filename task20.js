// freelancer and project details
let accountVerified = true;
let skillsMatch = true;
let rating = 4.5;
let activeProjects = 2;
let projectBudget = 50000;
let minimumBudget = 30000;
let paymentInEscrow = true;

let assignmentStatus = "";

// checking account verification
if (accountVerified === true) {

    // checking skills
    if (skillsMatch === true) {

        // rating must be 4.0 or above
        if (rating >= 4.0) {

            // can't take a new project if already handling 3
            if (activeProjects < 3) {

                // checking budget
                if (projectBudget >= minimumBudget) {

                    // checking escrow payment
                    if (paymentInEscrow === true) {
                        assignmentStatus = "Approved - Project assigned to freelancer";
                    }
                    else {
                        assignmentStatus = "Rejected - Client payment not deposited in escrow";
                    }

                }
                else {
                    assignmentStatus = "Rejected - Project budget is below freelancer's minimum budget";
                }

            }
            else {
                assignmentStatus = "Rejected - Freelancer already has 3 or more active projects";
            }

        }
        else {
            assignmentStatus = "Rejected - Freelancer rating is below 4.0";
        }

    }
    else {
        assignmentStatus = "Rejected - Skills do not match project requirements";
    }

}
else {
    assignmentStatus = "Rejected - Freelancer account is not verified";
}

// final output
console.log("Project Assignment Status:", assignmentStatus);