import { MODIFIER_PERSISTENCE_TYPE } from "../ability_entity_data/ability_entity_type.js";

export const frostbolt = {
    id:"frostbolt",
    display_id: "Frostbolt",
    damage_type: {
        category: "elemental",
        type: "frost"
    },
    cooldown: 3,
    resource: [
        {type: "mana", amount: 10}
    ],
    required: [
        {type: "mana", amount: 10}
    ],
    form: {
        type: "projectile",
        data_config: {
            sprite: "Images/Abilities/simple_magic/spellbolt_test.png",
            radius: 15,
            speed: 700,
            scale: 1.25 //not sure if i really need, just incase for dynamic size or something, remove if doesnt come to fruition
        },
    },
    effect:[
        {type: "damage", sub_type: "health",amount: 5},
        {type: "slow", duration: 10, amount: 0.3, persistence_type: MODIFIER_PERSISTENCE_TYPE.TEMPORAL},
        {type: "drain", sub_type: "health", duration:10, amount:2, ticks: 5}
    ]

}

