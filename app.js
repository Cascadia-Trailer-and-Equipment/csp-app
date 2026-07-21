"use strict";

const homeScreen = document.getElementById("homeScreen");
const inspectionScreen = document.getElementById("inspectionScreen");
const newInspectionButton = document.getElementById("newInspection");
const backButton = document.getElementById("backButton");
const inspectionForm = document.getElementById("inspectionForm");
const customerNameInput = document.getElementById("customerName");
const vinInput = document.getElementById("vin");
const formMessage = document.getElementById("formMessage");

function showInspectionScreen() {
    homeScreen.hidden = true;
    inspectionScreen.hidden = false;
    customerNameInput.focus();
}

function showHomeScreen() {
    inspectionScreen.hidden = true;
    homeScreen.hidden = false;
    formMessage.textContent = "";
}

newInspectionButton.addEventListener("click", showInspectionScreen);
backButton.addEventListener("click", showHomeScreen);

inspectionForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const customerName = customerNameInput.value.trim();
    const vin = vinInput.value.trim().toUpperCase();

    if (!customerName) {
        formMessage.textContent = "Customer name is required.";
        customerNameInput.focus();
        return;
    }

    formMessage.textContent =
        `Inspection started for ${customerName}${vin ? ` — VIN ${vin}` : ""}.`;
});
