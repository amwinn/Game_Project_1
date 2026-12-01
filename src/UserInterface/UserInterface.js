import { createVitalsUI } from "./Vitals.js";

//export const gameUI = document.getElementById("gameUI");

export function loadUI() {
    const vitalsUI = createVitalsUI();

    return {
        vitalsUI: vitalsUI
    }
}