import { ITEM_STATE } from "../../data/item_data/item_state.js";
import { generateUID, Sprite } from "../Utility.js";
import { Vector2 } from "../Utility.js";

export const worldItems = [];

export default class Item {
    constructor(itemData) {
        this.itemData = itemData;
        this.id = itemData.id;
        this.uid = generateUID();
        this.state = ITEM_STATE.STATELESS;
        this.uiObject = null;
        this.durability = {
            current: itemData.durability.default,
            max: itemData.durability.max
        };
        this.owner = null;
        this.sprite = new Sprite(itemData.form.data_config.icon_sprite, null, null); //will rely on item_render and loaded imagegroup
        this.position = new Vector2(null, null);

        // this.position = {
        //     inventory: new Vector2(null, null), //add clamp function when in inventory so it cant leave bounds of container
        //     world: new Vector2(null, null)
        // };

    }


    switchState(newState) {
        console.log("changing state from " + this.state + " to "+ newState )
        if(!Object.values(ITEM_STATE).includes(newState)) {return;}
        this.state = newState;
        this.uiObject?.remove();
        this.uiObject = null;
        this.position.x = null;
        this.position.y = null;
    }
    
}


//remove some of the constructor args after we are done testing, mostly sprite, x, y, etc. we can grab those from the data at some point
