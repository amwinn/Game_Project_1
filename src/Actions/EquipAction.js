import { requiredCheck, resourceCheck } from "../AbilityLogic/AbilityValidation.js";
import { equip } from "../GameLogic/ContainerLogic.js";

export default class EquipAction {
    constructor(entity, container, item) {
        this.entity = entity;
        this.container = container;
        this.item = item;

    }


    process() {
        const itemData = this.item.itemData;
        if(resourceCheck(this.entity, itemData.resource) && requiredCheck(this.entity, itemData.resource)) {
            equip(this.entity, this.container, this.item);
        }
        
        //dont add validation yet, just simply add item to player equipment obj
        //then remove from inventory array
        //create container class function that wipes the uiObject
        //create an item class function that switches state

    }
}