import { ITEM_STATE } from "../../data/item_data/item_state.js";
import { GNARLED_STAFF_ICON } from "../../data/item_data/staff_render.js";
import { tileMapConfig } from "../GameLogic/MapLogic.js";
import { gameUI, screenSize } from "../Main.js";



export function createInventoryContainer(container) {
    const inventoryContainer = document.createElement("div");
    inventoryContainer.classList.add("defaultContainer");
    inventoryContainer.style.width = `${container.dw}px`;
    inventoryContainer.style.height = `${container.dh}px`;
    gameUI.appendChild(inventoryContainer);
    container.uiObject = inventoryContainer;
    const headerBar = document.createElement("div");
    headerBar.classList.add("defaultContainerHeader");
    headerBar.textContent = "Inventory"
    inventoryContainer.appendChild(headerBar);
    headerBar.addEventListener("pointerdown", (e) => {
        dragContainer(e, inventoryContainer);
    });
    //return inventoryContainer;
}

//the loop that iterates through the container could also be outside the function, and then in each iteration of the loop it calls the function
//would then need to change the parameters of the function to work
export function createContainerContents(containerElement, item) {
    if(item.uiObject !== null || item.state !== ITEM_STATE.INVENTORY) {return;}
    const itemUIObject = document.createElement("div");
    itemUIObject.style.width = `${tileMapConfig.tsize}px`;
    itemUIObject.style.height = `${tileMapConfig.tsize}px`;
    itemUIObject.style.backgroundImage = `url("${GNARLED_STAFF_ICON}")`;
    itemUIObject.style.backgroundSize = "contain"; //scales image to div
    itemUIObject.style.backgroundRepeat = "no-repeat";
    // itemUIObject.style.backgroundColor = "red"

    
    item.uiObject = itemUIObject;
    
    containerElement.appendChild(itemUIObject);
    console.log(containerElement.children)
    //create div element
    //createdDivName.style.width/height/backgroundImage:ICON_RENDER or thus akin/backgroundSize:contain, backgroundRepeat: no-repeat
    //connect element to item with item property such as item.uiObject = createdDivName
}

function dragContainer(e, containerElement) {
    // const mouse = {x: e.clientX, y: e.clientY};
    const bounds = containerElement.getBoundingClientRect();
    // const x = rect.x;
    // const y = rect.y;
    // const dw = rect.width;
    // const dh = rect.height;
    const offSet = {
        x: e.clientX - bounds.x,
        y: e.clientY - bounds.y
    }


    const xMax = Math.max(0, screenSize.width - bounds.width);
    const yMax = Math.max(0, screenSize.height - bounds.height);


    function move(e){
        const x = e.clientX - offSet.x;
        const y = e.clientY - offSet.y;

        containerElement.style.left = `${Math.max(0, Math.min(x, xMax))}px`;
        containerElement.style.top = `${Math.max(0, Math.min(y, yMax))}px`
    }
    function complete() {
        document.removeEventListener("pointermove", move);
        document.removeEventListener("pointerup", complete);
    }

    document.addEventListener("pointermove", move)
    document.addEventListener("pointerup", complete);


    

}

function dragItem(containerElement, itemElement) {
    containerBounds = containerElement.getBoundingClientRect();
}
function dragManager(containerElement, itemElement, event) {
    //figure out if dragging container or item
    //call a clamp function in here for items
    //call a clamp function for container (on window bounds?)
    //probably need to separate the logic for dragging container and item into two diff functions?
    
}



//bstorm
//dont make box resizeable at first, just get working first
//click and drag box around
//make sure items objects in inventory cant be dragged outside (dont worry about delete yet)
//dragging an item needs to remove and readd the item into the inventory array so that it renders first
//make simple box for now, dont need art or styling yet