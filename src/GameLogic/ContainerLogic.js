import { ITEM_STATE } from "../../data/item_data/item_state.js";
import { getEquipSlot } from "../Item/ItemLogic.js";

export function processDoubleClick(entity, container, item) {
    console.log("d")
    switch(container.owner) {
        case entity :
            console.log("s")
            equip(entity, container, item);
            break;
        default :
            containerTransfer();
            break;
    }
    //check the container owner
    //if entity, then attempt to equip
    //if not entity, then attempt container to container transfer between container and entity.backpack via their respective invetnory array properties

}

function containerTransfer(item, oldContainer, newContainer) {

}

function equip(entity, container, item) {
    const slot = getEquipSlot(item);
    if(entity.paperdoll[slot]!== null) {
        container.addItem(entity.paperdoll[slot]);
    } 
    entity.paperdoll[slot] = item;
    container.removeItem(item);
    item.switchState(ITEM_STATE.PAPERDOLL);
    console.log(container.inventory)
}