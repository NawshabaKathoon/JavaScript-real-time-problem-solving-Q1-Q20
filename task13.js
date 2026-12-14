// traffic details
let signalColour = "Green";
let emergencyVehicle = false;
let pedestrianCrossing = false;
let policeOverride = false;
let policeInstruction = "Stop";

let vehicleAction = "";

// checking police override first
if (policeOverride === true) {
    vehicleAction = "Follow Police Instruction - " + policeInstruction;
}

// emergency vehicle comes next
else if (emergencyVehicle === true) {
    vehicleAction = "Give Priority to Emergency Vehicle";
}

// pedestrians crossing - vehicles must stop
else if (pedestrianCrossing === true) {
    vehicleAction = "Stop for Pedestrians";
}

// nothing special? just follow the signal
else {

    // checking signal colour
    switch (signalColour) {
        case "Red":
            vehicleAction = "Stop";
            break;
        case "Yellow":
            vehicleAction = "Prepare to Stop";
            break;
        case "Green":
            vehicleAction = "Move";
            break;
        default:
            vehicleAction = "Invalid Signal Colour";
    }

}

// final output
console.log("Signal Colour:", signalColour);
console.log("Vehicle Action:", vehicleAction);