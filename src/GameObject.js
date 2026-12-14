import { Sprite } from "./Utility.js";
import { GAMEOBJECT_SUBTYPE } from "../data/biome_data/biome_type.js";


export const gameObjectArray = [];



export default class GameObject {


    constructor(type, position, size) {
        this.category = null;
        this.type = type;
        this.position = position;
        this.size = size;
        this.sprite;

    }


}


