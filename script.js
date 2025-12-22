// Grab sliders and badges
const q1 = document.getElementById("q1");
const q2 = document.getElementById("q2");
const q3 = document.getElementById("q3");
const q4 = document.getElementById("q4");
const q5 = document.getElementById("q5");

const q1Value = document.getElementById("q1Value");
const q2Value = document.getElementById("q2Value");
const q3Value = document.getElementById("q3Value");
const q4Value = document.getElementById("q4Value");
const q5Value = document.getElementById("q5Value");

const checkBtn = document.getElementById("checkBtn");
const bottomAlert = document.getElementById("bottomAlert");

// Update badges
function updateQ1() { q1Value.innerText = q1.value; }
function updateQ2() { q2Value.innerText = q2.value; }
function updateQ3() { q3Value.innerText = q3.value; }
function updateQ4() { q4Value.innerText = q4.value; }
function updateQ5() { q5Value.innerText = q5.value; }

updateQ1(); updateQ2(); updateQ3(); updateQ4(); updateQ5();

q1.addEventListener("input", updateQ1);
q2.addEventListener("input", updateQ2);
q3.addEventListener("input", updateQ3);
q4.addEventListener("input", updateQ4);
q5.addEventListener("input", updateQ5);

// Calculate total
function getTotal() {
    return Number(q1.value) + Number(q2.value) + Number(q3.value) + Number(q4.value) + Number(q5.value);
}

// Show bottom alert
function showBottomAlert(message) {
    bottomAlert.innerText = message;
    bottomAlert.classList.add("show");
    setTimeout(() => {
        bottomAlert.classList.remove("show");
    }, 3000); // hide after 3 seconds
}

// Check button click
function checkNaughtyOrNice() {
    const total = getTotal();
    if(total >= 45) {
        showBottomAlert("🎅 Amazing! You are very nice this year!");
    } else if(total >= 30) {
        showBottomAlert("🙂 Not bad! You are somewhat nice.");
    } else {
        showBottomAlert("🪨 Uh-oh… looks like you might get some coal!");
    }
}

checkBtn.addEventListener("click", checkNaughtyOrNice);

// Generate snowflakes
function createSnow() {
    const snowContainer = document.querySelector('.snow');
    const count = 100;
    for(let i = 0; i < count; i++){
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        snowflake.style.left = Math.random() * 100 + 'vw';
        snowflake.style.animationDuration = 5 + Math.random() * 10 + 's';
        snowflake.style.opacity = 0.5 + Math.random() * 0.5;
        snowflake.style.width = 2 + Math.random() * 6 + 'px';
        snowflake.style.height = snowflake.style.width;
        snowContainer.appendChild(snowflake);
    }
}
createSnow();
