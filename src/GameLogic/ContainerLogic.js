import { ITEM_STATE } from "../../data/item_data/item_state.js";
import { applyEffects } from "../AbilityLogic/AbilityEffect.js";
import EquipAction from "../Actions/EquipAction.js";
import { getEquipSlot } from "../Item/ItemLogic.js";

export function processDoubleClick(entity, container, item) {
    console.log("d")
    switch(container.owner) {
        case entity :
            const equipAction = new EquipAction(entity, container, item);
            equipAction.process();
            //equip(entity, container, item);
            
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

export function equip(entity, container, item) {
    const slot = getEquipSlot(item);
    if(entity.paperdoll[slot]!== null) {
        container.addItem(entity.paperdoll[slot]);
    } 
    entity.paperdoll[slot] = item;
    container.removeItem(item);
    item.switchState(ITEM_STATE.PAPERDOLL);
    applyEffects(item.itemData.effect, item, item.itemData, entity, entity)
    console.log(container.inventory)
}