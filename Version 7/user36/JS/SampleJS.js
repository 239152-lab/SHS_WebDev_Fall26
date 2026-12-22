

// FEATURE 1: Change text
function changeText() {
    document.getElementById("textChange").innerHTML =
        "Thanks for visiting my webpage!";
}


// FEATURE 2: Change text style
function changeStyle() {
    document.getElementById("styleText").classList.add("highlighted");
}


// FEATURE 3: Change background color
function changeBackground() {
    document.body.style.backgroundColor = "#d9eaff";
}


// FEATURE 4: Display an alert
function showAlert() {
    alert("Welcome to my JavaScript webpage!");
}


// FEATURE 5: Display date and time
function showDate() {
    document.getElementById("dateDisplay").innerHTML =
        new Date().toLocaleString();
}


// FEATURE 6: Show and hide text
function toggleText() {
    var x = document.getElementById("hiddenText");

    if (x.style.display === "none") {
        x.style.display = "block";
    } else {
        x.style.display = "none";
    }
}


// FEATURE 7: Mouse hover
function mouseOver() {
    document.getElementById("hoverText").innerHTML =
        "Your mouse is over the text!";
}

function mouseOut() {
    document.getElementById("hoverText").innerHTML =
        "Move your mouse over this sentence!";
}


// FEATURE 8: Character counter
function countCharacters() {
    var message = document.getElementById("messageInput").value;

    document.getElementById("characterCount").innerHTML =
        "Characters: " + message.length;
}


// EXTRA FEATURE 9: Print webpage
function printPage() {
    window.print();
}


// EXTRA FEATURE 10: Scrolling browser tab title
var space = " ";
var pos = 0;
var msg = "My JavaScript Webpage";

function Scroll() {
    document.title =
        msg.substring(pos, msg.length) +
        space +
        msg.substring(0, pos);

    pos++;

    if (pos > msg.length) {
        pos = 0;
    }

    window.setTimeout(Scroll, 250);
}

Scroll();
