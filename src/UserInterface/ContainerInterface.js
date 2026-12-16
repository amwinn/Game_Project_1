import { gameUI } from "../Main.js";



export function renderInventoryContainer(container) {
    const inventoryContainer = document.createElement("div");
    inventoryContainer.classList.add("defaultInventoryContainer");
    inventoryContainer.style.width = `${container.dw}px`;
    inventoryContainer.style.height = `${container.dh}px`;
    gameUI.appendChild(inventoryContainer);
}

export function renderContainerContents(container) {
    
}



//bstorm
//dont make box resizeable at first, just get working first
//click and drag box around
//make sure items objects in inventory cant be dragged outside (dont worry about delete yet)
//dragging an item needs to remove and readd the item into the inventory array so that it renders first
//make simple box for now, dont need art or styling yet