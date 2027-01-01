import { MODIFIER_PERSISTENCE_TYPE } from "../../data/ability_entity_data/ability_entity_type";
import { EFFECT_TYPE } from "../../data/effect_data/effect_type";

export function modifyStat(stat, amount) { 
    

}

export function manageVitalStats(entity) {
    //check each stat, if stat.current > stat.max, stat.current = stat.max
    //check if health = 0, if so state = dead or delete - something akin
    for(const stat in entity.stats) {
        entity.stats[stat].max = returnMaxStat(entity, stat);
    }
}

function returnMaxStat(entity, stat) {
    const baselineMax = entity.configReference.stats[stat].max;
    let max = 0;
    for(const modifier of entity.modifiers) {
        if(!modifier.active) {continue;}
        if(modifier.effect.type === EFFECT_TYPE.STAT_MAX && modifier.effect.sub_type === stat) {
            max += modifier.effect.amount;
        }
    }
    return (baselineMax + max);
    //iterate through modifiers
    //if active:
    //check for effect.type stat_max (literally stat_max, or whatever effect type is called, not stat parameter)
    //for such type:
    // max += modifer.effect.amount or something akin
    //at end of function, return (baselineMax + max);
}
//didnt need, keeping incase can repurpose for other modification ops
// function getComponentAmount(entity, effectType, effectSubType, modifierPersistenceType) {
//     let component = 0;
//     for(const modifier of entity.modifiers) {
//         if(modifier.active === false || modifier.persistence_type !== modifierPersistenceType) {continue;}
//         if(modifier.effect.sub_type === effectSubType && modifier.effect.type === effectType) {
//             component += modifier.effect.amount;
//         }
//     }
//     return component;
// }



// when calculating max-hp, use player.stats.health.max for runtime, and then when using the baseline default for calculating, use player.configReference.stats.health.max, since it is immutable