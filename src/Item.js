import { generateUID } from "./Utility.js";
import { Vector2, Vector3 } from "./Utility.js";

export default class Item {
    constructor(itemData, sprite) {
        this.id = itemData.id;
        this.uid = generateUID();
        this.durability = itemData.durability; //will rely on item_data
        this.durability.current = this.durability.default;
        this.owner = null;
        this.sprite = sprite; //will rely on item_render and loaded imagegroup
        this.position = {
            inventory: new Vector3(null, null, null),
            world: new Vector2(null, null)
        };


    }
}


//remove some of the constructor args after we are done testing, mostly sprite, x, y, etc. we can grab those from the data at some point
