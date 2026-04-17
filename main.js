// ===================================================
// main.js — ELECTRAC Electricity Classifier
// Q4 Drill 1 | External JavaScript File
// ===================================================
 
// --- JavaScript Data Types & Variables ---
// String variables for each consumption category
var categoryLifeline = "Lifeline Consumer";       // 0–100 kWh
var categoryLow      = "Low Consumption";          // 101–200 kWh
var categoryAvg      = "Average Consumption";      // 201–300 kWh
var categoryHigh     = "High Consumption";         // 301–500 kWh
var categoryVHigh    = "Very High Consumption";    // above 500 kWh
 
// String variables for descriptions
var descLifeline = "Discounted electricity rates to help low-income households.";
var descLow      = "Normal residential rate.";
var descAvg      = "Typical electricity usage.";
var descHigh     = "Higher electricity usage.";
var descVHigh    = "Heavy electricity users.";
 
// String variables for kWh ranges
var rangeLifeline = "0 – 100 kWh";
var rangeLow      = "101 – 200 kWh";
var rangeAvg      = "201 – 300 kWh";
var rangeHigh     = "301 – 500 kWh";
var rangeVHigh    = "Above 500 kWh";
 
// Emoji icons per tier
var iconLifeline = "✨";
var iconLow      = "🍃";
var iconAvg      = "🏠";
var iconHigh     = "⚠️";
var iconVHigh    = "🚨";
 
// --- good job popup ---
// Each low-consumption tier gets its own message + icon
var praiseData = {
    lifeline: {
        icon: "👑",
        title: "Embodiment of Eco-Friendly",
        msg: "Contributor to a greener and cleaner planet!",
        sub: "Keep up the low energy consumption!!"
    },
    low: {
        icon: "🌟",
        title: "Great job!",
        msg: "Keep up the low consumption!!",
        sub: "By doing so, you're saving our environment too!"
    }
};
 
// --- Main Classification Function ---
function checkClass() {
 
    // Get input value from the form field
    var inputValue = document.getElementById("consumption").value;
 
    // Convert the input string to a floating-point number
    var kWh = parseFloat(inputValue);
 
    // Get element references for output display (innerHTML)
    var errorMsg    = document.getElementById("error-msg");
    var resultBox   = document.getElementById("result-box");
    var resultIcon  = document.getElementById("result-icon");
    var resultCat   = document.getElementById("result-category");
    var resultRange = document.getElementById("result-range");
    var resultDesc  = document.getElementById("result-desc");
 
    // --- Input Validation ---
    // Check if input is empty
    if (inputValue === "" || inputValue === null) {
        // Use innerHTML to display error message
        errorMsg.innerHTML = "⚠️ Please enter a kWh value before classifying.";
        resultBox.style.display = "none"; // Hide result box
        return; // Stop function execution
    }
 
    // Check if input is not a number or is negative (Boolean check)
    if (isNaN(kWh) || kWh < 0) {
        errorMsg.innerHTML = "⚠️ Invalid input. Please enter a positive number.";
        resultBox.style.display = "none";
        return;
    }
 
    // Clear any existing error message once input is valid
    errorMsg.innerHTML = "";
 
    // --- Conditional Statements for Classification ---
    // Each condition checks the numeric range of kWh
 
    if (kWh <= 100) {
        // Lifeline Consumer: 0 to 100 kWh
        displayResult(resultBox, resultIcon, resultCat, resultRange, resultDesc,
            iconLifeline, categoryLifeline, rangeLifeline, descLifeline);
        // Show praise popup for lifeline tier
        showPraise(praiseData.lifeline);
 
    } else if (kWh <= 200) {
        // Low Consumption: 101 to 200 kWh
        displayResult(resultBox, resultIcon, resultCat, resultRange, resultDesc,
            iconLow, categoryLow, rangeLow, descLow);
        // Show praise popup for low consumption tier
        showPraise(praiseData.low);
 
    } else if (kWh <= 300) {
        // Average Consumption: 201 to 300 kWh
        displayResult(resultBox, resultIcon, resultCat, resultRange, resultDesc,
            iconAvg, categoryAvg, rangeAvg, descAvg);
 
    } else if (kWh <= 500) {
        // High Consumption: 301 to 500 kWh
        displayResult(resultBox, resultIcon, resultCat, resultRange, resultDesc,
            iconHigh, categoryHigh, rangeHigh, descHigh);
 
    } else {
        // Very High Consumption: above 500 kWh
        displayResult(resultBox, resultIcon, resultCat, resultRange, resultDesc,
            iconVHigh, categoryVHigh, rangeVHigh, descVHigh);
    }
}
 
// --- Helper Function: Display Result ---
// Uses innerHTML to update the result box elements
function displayResult(box, iconEl, catEl, rangeEl, descEl, icon, category, range, desc) {
 
    // Update innerHTML of each result element
    iconEl.innerHTML  = icon;
    catEl.innerHTML   = category;
    rangeEl.innerHTML = "Range: " + range;
    descEl.innerHTML  = desc;
 
    // Show the result box using style.display
    box.style.display = "block";
 
    // Re-trigger the fade-in animation
    box.style.animation = "none";
    box.offsetHeight; // Trigger reflow
    box.style.animation = "";
}
 
document.addEventListener("DOMContentLoaded", function () {
 
    // Get the input element
    var inputField = document.getElementById("consumption");
 
    // Add keyboard event listener
    inputField.addEventListener("keydown", function (event) {
        // Boolean check: if the pressed key is Enter (key code 13)
        if (event.key === "Enter") {
            checkClass(); // Call the classification function
        }
    });
});
 
// --- Praise Popup Functions ---
 
// Show the praise popup with the correct message data
function showPraise(data) {
    // Set popup content using innerHTML
    document.getElementById("praise-icon").innerHTML  = data.icon;
    document.getElementById("praise-title").innerHTML = data.title;
    document.getElementById("praise-msg").innerHTML   = data.msg;
    document.getElementById("praise-sub").innerHTML   = data.sub;
 
    // Add .active class to show the overlay (CSS handles display:flex)
    document.getElementById("praise-overlay").classList.add("active");
}
 
// Close/hide the praise popup
function closePraise() {
    document.getElementById("praise-overlay").classList.remove("active");
}