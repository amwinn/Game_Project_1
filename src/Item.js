import { generateUID } from "./Utility.js";
import { Vector2, Vector3 } from "./Utility.js";

export default class Item {
    constructor(itemData, sprite) {
        this.id = itemData.id;
        this.uid = generateUID();
        this.durability = {
            current: itemData.durability.default,
            max: itemData.durability.max
        };
        this.owner = null;
        this.sprite = sprite; //will rely on item_render and loaded imagegroup
        this.position = {
            inventory: new Vector2(null, null), //add clamp function when in inventory so it cant leave bounds of container
            world: new Vector2(null, null)
        };


    }
}


//remove some of the constructor args after we are done testing, mostly sprite, x, y, etc. we can grab those from the data at some point
