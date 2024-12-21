const roles = ["software engineer.", "linguist.", "classical pianist.", "film enthusiast."];
let roleIndex = 0;
let charIndex = 0;
const typingSpeed = 75;
const erasingSpeed = 75;
const delayBetweenRoles = 2500;
const dynamicText = document.getElementById("dynamic-text");

function type() {
    if (charIndex < roles[roleIndex].length) {
        dynamicText.textContent += roles[roleIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingSpeed);
    } else {
        setTimeout(erase, delayBetweenRoles);
    }
}

function erase() {
    if (charIndex > 0) {
        dynamicText.textContent = roles[roleIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingSpeed);
    } else {
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(type, typingSpeed);
    }
}

document.addEventListener("DOMContentLoaded", function() {
    setTimeout(type, delayBetweenRoles);
});