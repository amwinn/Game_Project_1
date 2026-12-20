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
    headerBar.style.color = "rgb(162, 143, 164)";
    inventoryContainer.appendChild(headerBar);
    headerBar.addEventListener("pointerdown", (e) => {
        dragContainer(e, container);
    });
    //return inventoryContainer;
}

//the loop that iterates through the container could also be outside the function, and then in each iteration of the loop it calls the function
//would then need to change the parameters of the function to work
export function createContainerContents(container, item) {
    const containerElement = container.uiObject;
    if(item.uiObject !== null || item.state !== ITEM_STATE.INVENTORY) {return;}
    const itemUIObject = document.createElement("div");
    itemUIObject.style.position = "absolute";
    itemUIObject.style.width = `${tileMapConfig.tsize/2}px`;
    itemUIObject.style.height = `${tileMapConfig.tsize/2}px`;
    itemUIObject.style.backgroundImage = `url("${GNARLED_STAFF_ICON}")`;
    itemUIObject.style.backgroundSize = "contain"; //scales image to div
    itemUIObject.style.backgroundRepeat = "no-repeat";
    // itemUIObject.style.backgroundColor = "red"

    
    item.uiObject = itemUIObject;
    
    containerElement.appendChild(itemUIObject);
    itemUIObject.addEventListener("pointerdown", (e) => {
        dragItem(e, container, item);
    });
    console.log(containerElement.children)
    //create div element
    //createdDivName.style.width/height/backgroundImage:ICON_RENDER or thus akin/backgroundSize:contain, backgroundRepeat: no-repeat
    //connect element to item with item property such as item.uiObject = createdDivName
}

function dragContainer(e, container) {
    const containerElement = container.uiObject;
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


    const xMax = screenSize.width - bounds.width;
    const yMax = screenSize.height - bounds.height;


    function start(e){
        const x = e.clientX - offSet.x;
        const y = e.clientY - offSet.y;

        containerElement.style.left = `${Math.max(0, Math.min(x, xMax))}px`;
        containerElement.style.top = `${Math.max(0, Math.min(y, yMax))}px`;
    }
    function end() {
        document.removeEventListener("pointermove", start);
        document.removeEventListener("pointerup", end);
    }

    document.addEventListener("pointermove", start)
    document.addEventListener("pointerup", end);

}

function dragItem(e, container, item) {
    container.uiObject.appendChild(item.uiObject); //no need to remove item element, calling append again seems to move it to top of render stack
    const containerElement = container.uiObject;
    const itemElement = item.uiObject;
    const headerElement = containerElement.querySelector(".defaultContainerHeader");
    const headerBounds = headerElement.getBoundingClientRect();
    const containerBounds = containerElement.getBoundingClientRect();
    const itemBounds = itemElement.getBoundingClientRect();

    const offSet = {
        x: e.clientX - itemBounds.x,
        y: e.clientY - itemBounds.y
    }
    const yMin = containerBounds.y - headerBounds.y + headerBounds.height;
    const xMax = containerBounds.width - itemBounds.width;
    const yMax = containerBounds.height - itemBounds.height;
    console.log(xMax, yMax)

    function start(e) {
        itemElement.style.backgroundColor = "rgba(0,0,0,.5)"
        const x = e.clientX - containerBounds.x - offSet.x;
        const y = e.clientY - containerBounds.y - offSet.y;
        itemElement.style.left = `${Math.max(0, Math.min(x, xMax))}px`;
        itemElement.style.top = `${Math.max(yMin, Math.min(y, yMax))}px`;
    }

    function end() {
        itemElement.style.backgroundColor = "transparent";
        document.removeEventListener("pointermove", start);
        document.removeEventListener("pointerup", end);

    }

    document.addEventListener("pointermove", start);
    document.addEventListener("pointerup", end);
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