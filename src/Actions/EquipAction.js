export default class EquipAction {
    constructor(entity, container, item) {
        this.entity = entity;
        this.container = container;
        this.item = item;

    }


    process(entity, container, item) {
        entity.equipment.hand_right = item;
        //dont add validation yet, just simply add item to player equipment obj
        //then remove from inventory array
        //create container class function that wipes the uiObject
        //create an item class function that switches state

    }
}