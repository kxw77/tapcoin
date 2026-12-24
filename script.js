
let coins = Number(localStorage.getItem("coins")) || 0;
let energy = Number(localStorage.getItem("energy")) || 1000;
const power = 1;

const coinsElement = document.getElementById("coins");
const energyElement = document.getElementById("energy");
const powerElement = document.getElementById("power");
const tapButton = document.getElementById("tapButton");

function update() {
    coinsElement.textContent = coins;
    energyElement.textContent = energy;
    powerElement.textContent = power;

    localStorage.setItem("coins", coins);
    localStorage.setItem("energy", energy);
}

tapButton.addEventListener("click", () => {
    if (energy >= 1) {
        coins += power;
        energy -= 1;
        update();
    }
});

setInterval(() => {
    if (energy < 1000) {
        energy = Math.min(1000, energy + 1);
        update();
    }
}, 1000);

update();
