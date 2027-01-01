import { MODIFIER_PERSISTENCE_TYPE } from "../../data/ability_entity_data/ability_entity_type.js";
import { returnSpeed } from "../GameLogic/MovementLogic.js";

export function assignActiveness(entity, newModifier) {
    if(newModifier.persistenceType !== MODIFIER_PERSISTENCE_TYPE.TEMPORAL) {
        newModifier.active = true;
        return;
    }
    for(const modifier of entity.modifiers) {
        if(modifier === newModifier) {
            continue; //mainly for updateActiveness() to not check agains itself
        }
        if(modifier.effect.type !== newModifier.effect.type) {
            continue;
        }

        if(modifier.amount > newModifier.amount) {
            newModifier.active = false;
            return;
        }
        if(modifier.amount === newModifier.amount) {

            if(newModifier.durationRemaining <= modifier.durationRemaining) {
                newModifier.active = false;
                return;
            }
        }
    }
    console.log("its active:", newModifier.effect.type)
    newModifier.active = true;
}


export function updateActiveness(entity) {
    for(const modifier of entity.modifiers) {
        modifier.active = false;
    }
    for(const modifier of entity.modifiers) {
        assignActiveness(entity, modifier);
    }
    entity.speed = returnSpeed(entity);
}

export function updateModifiers(entity, deltaTime) {
    for(let i = 0; i < entity.modifiers.length; i++) {
        entity.modifiers[i].update(deltaTime);
        if(entity.modifiers[i].delete) {
            entity.modifiers.splice(i, 1);
            updateActiveness(entity);
            i--;//just so that it doesnt skip the next one, if works here implement elsewhere too, dont want to have to iterate backwards, aesthetically void
        }
    }
    entity.speed = returnSpeed(entity);
}



//intent is to call these functions only when an item is removed/equipped
//could even put inside an object? 
//when adding or removing item:
//modifierCheck.item.effect.persistence_type
//which would call as such:
//const modifierCheck = {MODIFIER_PERSISTENCE_TYPE.CONDITIONAL: updateConditionalModifiers()}
//or even just make modifierCheck a function with internal switch statement with cases for conditional/indeterminate which is passed as param
//modifierCheck(item.effect.persistence_type)

function updateConditionalModifiers(entity) {
    if(!entity.modifiers) {alert("No Modifier Array!"); return;}
    //this function will not handle the stat changes of the modifiers, just modifier activeness, setting to inactive and or delete if not validated (equipped)
}
function updateIndeterminateModifiers(entity) {
    if(!entity.modifiers) {alert("No Modifier Array!"); return;}
    //this function will not handle the stat changes of the modifiers, just modifier activeness, setting to inactive and or delete if not validated (equipped)
}