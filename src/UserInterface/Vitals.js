// import { gameUI } from "./UserInterface.js";
import { gameUI } from "../Main.js"

// const vitalsContainer = document.createElement("div");
// vitalsContainer.classList.add("vitalsContainer");

// const healthBarContainer = document.createElement("div");
// const manaBarContainer = document.createElement("div");
// const staminaBarContainer = document.createElement("div");
// vitalsContainer.appendChild(healthBarContainer, manaBarContainer, staminaBarContainer);

// const healthBarFill = document.createElement("div");
// const manaBarFill = document.createElement("div");
// const staminaBarFill = document.createElement("div");

// healthBarContainer.appendChild(healthBarFill);
// manaBarContainer.appendChild(manaBarFill);
// staminaBarContainer.append(staminaBarFill);

//gameUI.appendChild(vitalsContainer);


export function createVitalsUI(){
    const vitalsContainer = document.createElement("div");
    vitalsContainer.classList.add("vitalsContainer");

    const healthBarContainer = document.createElement("div");
    const manaBarContainer = document.createElement("div");
    const staminaBarContainer = document.createElement("div");
    healthBarContainer.classList.add("statBar");
    manaBarContainer.classList.add("statBar");
    staminaBarContainer.classList.add("statBar");
    vitalsContainer.append(healthBarContainer, manaBarContainer, staminaBarContainer);

    const healthBarFill = document.createElement("div");
    healthBarFill.id = "healthFill";
    const manaBarFill = document.createElement("div");
    manaBarFill.id = "manaFill";
    const staminaBarFill = document.createElement("div");
    staminaBarFill.id = "staminaFill";

    healthBarContainer.appendChild(healthBarFill);
    manaBarContainer.appendChild(manaBarFill);
    staminaBarContainer.appendChild(staminaBarFill);

    gameUI.appendChild(vitalsContainer);

    return {
        healthBarContainer:healthBarContainer,
        healthBarFill:healthBarFill,
        manaBarContainer: manaBarContainer,
        manaBarFill:manaBarFill,
        staminaBarContainer:staminaBarContainer,
        staminaBarFill:staminaBarFill
    }
}

export function fillBar(bar, stat) {
    const fillPercentage = (stat.current/stat.max) * 100;
    bar.style.width = `${fillPercentage}%`;
}
