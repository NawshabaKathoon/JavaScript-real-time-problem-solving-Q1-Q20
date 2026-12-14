// electricity fault details
let faultType = "Transformer";
let affectedCustomers = 500;
let hospitalAffected = true;
let backupPowerAvailable = true;
let technicianAvailable = true;

let priority = "";
let actionPlan = "";
let requiredTeam = "";
let validFault = true;

// checking fault type
switch (faultType) {
    case "Transformer":
        requiredTeam = "Send Specialist Technician";
        break;
    case "Cable":
        requiredTeam = "Send Repair Team";
        break;
    case "Meter":
        requiredTeam = "Send Meter Repair Technician";
        break;
    default:
        validFault = false;   
}

// checking valid fault type
if (validFault === true) {

    // checking hospital priority
    if (hospitalAffected === true) {
        priority = "Highest Priority";
    }
    else if (affectedCustomers >= 100) {
        priority = "High Priority";
    }
    else {
        priority = "Normal Priority";
    }

    // checking backup power
    if (backupPowerAvailable === true) {
        actionPlan = "Provide Temporary Power Supply";
    }
    else {
        actionPlan = "No Temporary Power Supply";
    }

    // checking technician availability
    if (technicianAvailable === true) {
        actionPlan = actionPlan + " + " + requiredTeam;
    }
    else {
        actionPlan = actionPlan + " + Create Maintenance Request";
    }

    // final output
    console.log("Fault Type:", faultType);
    console.log("Affected Customers:", affectedCustomers);
    console.log("Priority:", priority);
    console.log("Action Plan:", actionPlan);

}
else {
    console.log("Invalid Fault Type - Cannot create action plan");
}