import { ITEM_STATE } from "../../data/item_data/item_state.js";
import { Vector2 } from "../Utility.js";

export default class Container {
    constructor() {
        this.inventory = [];
        this.uiObject = null;
        this.owner = null;
        this.dw = 350;//test property, move to data/config eventually
        this.dh = 350;//test property, move to data/config eventually
        this.position = new Vector2(10,10);
    }

    addItem(item) {
        this.inventory.push(item);
        item.switchState(ITEM_STATE.INVENTORY);
    }

    removeItem(item) {
        const index = this.inventory.indexOf(item);
        if(index>-1) {
            this.inventory.splice(index, 1);
        }
    }



}


//maybe in class args have config parameter, and then in constructor this.max_items = config.max_items
//so there would be a data file with different kinds of inventories like backback, stash, chest, etc.