import EffectOverTime from "../AbilityEntity/EffectOverTime.js";
import Modifier from "../AbilityEntity/Modifier.js";
import { applyDamage } from "./Damage.js";
import { assignActiveness, updateActiveness } from "./ModifierLogic.js";
//called in gamelogic.js in collision functions
//to clarify, effects is called effect in the spell data, therefor when this func is called in gamelogic.js the first param is (ability.effect), not (ability.effects)
export function applyEffects(effects, abilityEntity, abilityData, inflictor, inflicted) {
    effects.forEach((effect) => {
        switch(effect.type) {
            case "drain":
            case "funnel":
                const effectOverTime = new EffectOverTime(effect, inflictor, inflicted, abilityEntity, abilityData);
                if(inflicted.effectsOverTime) {
                    inflicted.effectsOverTime.push(effectOverTime);
                }
                break;
            case "damage":
                applyDamage(inflicted, inflictor, effect, abilityEntity, abilityData);
                //inflicted.stats.health.current -= effect.amount;
                break;
            case "mana_leech":
                if("mana" in inflicted) {
                    inflicted.stats.mana.current -= effect.amount;
                }
                //add to if statement && source.mana += effect.amount <= source.max_mana (could do something similar for min_mana? instead of setting to 0 as below)
                if("mana" in inflictor && (inflictor.mana + effect.amount <= inflictor.stats.mana.max)) {
                    //console.log("hasmana")
                    inflictor.stats.mana.current += effect.amount;
                } else if (inflictor.stats.mana && (inflictor.stats.mana.current + effect.amount > inflictor.stats.mana.max)) {
                    inflictor.mana.current = inflictor.stats.mana.max;
                }
                if(inflicted.stats.mana.current < inflicted.stats.mana.min) {
                    inflicted.stats.mana.current = inflicted.stats.mana.min;
                }
                break;
                //in progress:
                case "fast":
                    if (inflicted.modifiers) {
                        const modifier = new Modifier(effect, inflictor, inflicted, abilityEntity);
                        assignActiveness(inflicted, modifier);
                        inflicted.modifiers.push(modifier); //IMPORTANT effect is an object, not just "slow", slow is the effect object's value for the type key {type:"slow"}
                    }
                    break;
                case "slow":
                    if (inflicted.modifiers) { //&& inflicted.slowed !== true
                        const modifier = new Modifier(effect, inflictor, inflicted, abilityEntity);
                        assignActiveness(inflicted, modifier);
                        inflicted.modifiers.push(modifier); //IMPORTANT effect is an object, not just "slow", slow is the effect object's value for the type key {type:"slow"}
                        //assignActiveness(effect));
                        //coordinateModifiers(inflicted, ability, effect);
                        //inflicted.speed = setSpeed(inflicted);
                    } 
                    break;
                case "knockback":
                    //code taken from my gamelogic.js entityCollisionResolution and tweaked to only adjust one entity; if making improvements there, maybe tweak this again
                    if(abilityEntity.position.x === inflicted.position.x) {
                        inflicted.position.x -= effect.amount;
                    }

                    if(abilityEntity.position.x >= inflicted.position.x) {
                        inflicted.position.x -= effect.amount;
                    }
                    if(inflicted.position.x >= abilityEntity.position.x) {
                        inflicted.position.x += effect.amount;
                    }

                    if(abilityEntity.position.y >= inflicted.position.y) {
                        inflicted.position.y -= effect.amount;
                    }
                    if(inflicted.position.y >= abilityEntity.position.y) {
                        inflicted.position.y += effect.amount;
                    }
                    
                    // inflicted.position.x += (inflicted.velocity.x + effect.amount);
                    // inflicted.position.y += (inflicted.velocity.y + effect.amount);
                    break;
                case "stun":
                    if(inflicted.modifiers) {
                        const modifier = new Modifier(effect, inflictor, inflicted, abilityEntity);
                        assignActiveness(inflicted, modifier);
                        inflicted.modifiers.push(modifier);
                    }
                    break;
        } 
    }); 
    //cylce through the effects array
    //damage
    //heal
    //eot (effect over time, hot or dot)
    //buff
    //debuff
}

//removes old ones?
// export function updateModifiers(entity) {
//     for(let i = 0; i < entity.modifiers.length; i++) {
//         entity.modifiers[i].update();
//         if(entity.modifiers[i].delete) {
//             entity.modifiers.splice(i, 1);
//             updateActiveness(entity);
//             //entity.speed = setSpeed(entity);
//         }
//     }
//     entity.speed = setSpeed(entity);
// }
// export function updateModifiers(entity) {
//     for(const modifier of entity.modifiers) {
//         modifier.update();
//         //modifier.update();
//         if(modifier.delete) {
//             entity.modifiers.splice(modifier);
//         }
//     }
// }


//change up a bit, stop declaring the .active until the end, or else it will change many times
// export function assignActiveness(entity, newModifier) {
//     for(const modifier of entity.modifiers) {
//         if(modifier === newModifier) {
//             continue; //mainly for updateActiveness() to not check agains itself
//         }
//         if(modifier.effect.type !== newModifier.effect.type) {
//             console.log("different type")
//             continue;
//         }
//         console.log(modifier.durationRemaining, newModifier.durationRemaining)
//         if(modifier.amount > newModifier.amount) {
//             newModifier.active = false;
//             console.log("inactive by amount")
//             return;
//         }
//         if(modifier.amount === newModifier.amount) {
//             console.log("here")
//             if(newModifier.durationRemaining <= modifier.durationRemaining) {
//                 newModifier.active = false;
//                 console.log("decided upon by duration")
//                 return;
//             }
//         }
//     }
//     console.log("its active:", newModifier.effect.type)
//     newModifier.active = true;
// }

// export function updateActiveness(entity) {
//     for(const modifier of entity.modifiers) {
//         modifier.active = false;
//     }
//     for(const modifier of entity.modifiers) {
//         assignActiveness(entity, modifier);
//         //entity.speed = setSpeed(entity)
//         //console.log(setSpeed(entity))
//     }
//     entity.speed = setSpeed(entity);
// }


// export function assignActiveness(entity, effect,ability
// ) {
//     if(entity.modifiers) {
//         entity.modifiers.forEach((modifier, index) => {
//             if(modifier.effect.type === effect.type) {
//                 assignByAmount(modifier.effect, effect); //important to keep the .effect after modifier, so that the function doesnt have to account for such a thing
//             }
//             //check type ie. "slow"
//                 //if same check amount
//                     //if same check duration
//                         //longer duration stays active
//                     //if different, larger amount stays active
//                 //if different move on

//         })
//     }
// }


// //only handles duplicate effects perhaps
// export function coordinateModifiers(entity, ability, effect) {
//     for(const modifier of entity.modifiers) {
//         if(effect.type === modifier.effect.type && modifier.ability === ability) {
//             console.log("same")
//             console.log("match",ability, modifier.ability)
//         }  if (effect.type === modifier.effect.type && modifier.ability !== ability) {
//                 if(effect.duration > modifier.durationTimer) {
//                 console.log("DIFFERENT")
//                 modifier.active = false; //was modifier.effect.active
//                 console.log("inactive")
//             }
//             console.log("diff",ability, modifier.ability)
//         }
//     }
//     /////////////////////////////////////////////////////
//     // entity.modifiers.forEach((modifier, index) => {
//     //     if (effect.type === modifier.effect.type && modifier.ability === ability) {
//     //         console.log("match")
//     //     }

//     // })

// }


// export function setSpeed(entity) {
//     //entity.speed = entity.base_speed;
//     let fastComponent = 1; //1 default as additive and as multiplicative
//     let slowComponent = 0; //0 default as additive, 1 as multiplicative
//     let stunComponent = 1; //1 default as additive and multiplicative
//     for(const modifier of entity.modifiers) {
//         if(modifier.active === true) {
//             switch(modifier.effect.type) {
//                 case "slow":
//                     slowComponent = modifier.effect.amount;
//                     // entity.speed = 1 * (entity.base_speed - modifier.amount);
//                     break;
//                 case "fast":
//                     //maybe move the +1 to be in the data as 1.25 instead of .25
//                     fastComponent = modifier.effect.amount;
//                     // entity.speed = 1* (entity.base_speed + modifier.amount);
//                     break;
//                 case "stun":
//                     stunComponent = 0;
//                     console.log("STUN OVERRIDE")
//                     // entity.speed = 0;
//                     break;
                
//             }
//         }
//         //entity.speed = 1*((fastComponent-slowComponent) *stunComponent);
//     }
//     entity.speed = 1*((fastComponent-slowComponent)*stunComponent);
//     return entity.speed;

// }

//import modifier arrays here perhaps, and apply effects here? so calculations go here. modifier just handles the lifetime of the buffs/debuffs, not the -= amount etc.