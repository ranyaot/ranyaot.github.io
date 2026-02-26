/*
Program name: hw1.js
Author: Ranya Taha
Date created: 01/25/2026
Date last edited: 2/16/2026
Version: 1.0
Description: JavaScript for Patient registration form
*/

// Display current date
const d = new Date();
let text = d.toLocaleDateString();
document.getElementById("today").innerHTML = text;

//range slider
let slider = document.getElementById("range");
    let output = document.getElementById("range-slider");
    output.innerHTML = slider.value; // Display the default slider value
    slider.oninput = function() {output.innerHTML = this.value;} // Update the current slider value (each time you drag the slider handle)
