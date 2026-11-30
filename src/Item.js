import { generateUID } from "./Utility.js";

export default class Item {
    constructor(id, durability, sprite, x, y) {
        this.id = id;
        this.uid = generateUID();
        this.durability = durability; //will rely on item_data
        this.owner = null;
        this.sprite = sprite; //will rely on item_render and loaded imagegroup
        this.x = x; //probably remove from class arg
        this.y = y; //probably remove from class arg

    }
}


//remove some of the constructor args after we are done testing, mostly sprite, x, y, etc. we can grab those from the data at some point
