// candidate details
let candidateAge = 25;
let degreeCompleted = true;
let workExperience = 3;
let technicalScore = 80;
let communicationScore = 75;
let interviewCompleted = true;
let hrApproved = true;

let selectionStatus = "";
let rejectionReason = "";

// checking age
if (candidateAge >= 21 && candidateAge <= 35) {

    // checking degree
    if (degreeCompleted === true) {

        // checking experience
        if (workExperience >= 2) {

            // checking technical score
            if (technicalScore >= 70) {

                // checking communication score
                if (communicationScore >= 60) {

                    // checking interview
                    if (interviewCompleted === true) {

                        // checking HR approval
                        if (hrApproved === true) {
                            selectionStatus = "Selected";
                        }
                        else {
                            selectionStatus = "Rejected";
                            rejectionReason = "HR Approval Not Received";
                        }

                    }
                    else {
                        selectionStatus = "Rejected";
                        rejectionReason = "Interview Not Completed";
                    }

                }
                else {
                    selectionStatus = "Rejected";
                    rejectionReason = "Low Communication Score";
                }

            }
            else {
                selectionStatus = "Rejected";
                rejectionReason = "Low Technical Score";
            }

        }
        else {
            selectionStatus = "Rejected";
            rejectionReason = "Insufficient Work Experience";
        }

    }
    else {
        selectionStatus = "Rejected";
        rejectionReason = "Degree Not Completed";
    }

}
else {
    selectionStatus = "Rejected";
    rejectionReason = "Age Not Eligible";
}

// final output
console.log("Selection Status:", selectionStatus);
console.log("Rejection Reason:", rejectionReason);