//WIP, format not finalized
//id may be redundant
//need the array [] for required and effect because ill be feeding into a forEach (unless?), form will mostly all be type, speed, scale - could even add cooldown into there?

import { MODIFIER_PERSISTENCE_TYPE } from "../ability_entity_data/ability_entity_type.js"

export const spellbolt = {
    id:"spellbolt",
    display_id: "Spellbolt",
    damage_type: {
        category: "sorcery",
        type: "arcane"
    },
    cooldown: 3,
    resource: [
        {type: "mana", amount: 0}
    ],
    required: [
        {type: "mana", amount: 0}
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
        {type: "damage", sub_type: "health", amount: 1},
        {type: "slow", duration: 5, amount: 0.35, persistence_type: MODIFIER_PERSISTENCE_TYPE.TEMPORAL},
        {type: "drain", sub_type: "mana", duration: 10, amount: 1, ticks: 5}, //decided not to tie initital damage into the same effect, keeping a separate type: "damage" format instead
        {type: "drain", sub_type: "health", duration: 20, amount: 1, ticks: 5},
        {type: "drain", sub_type: "stamina", duration: 5, amount: 5, ticks: 3}
    ]

}

export const spellnova = {
    id:"spellnova",
    display_id: "Spell Nova",
    damage_type: {
        category: "sorcery",
        type: "arcane"
    },
    cooldown: 6,
    resource: [
        {type: "mana", amount: 1}
    ],
    required: [
        {type: "mana", amount: 10}
    ],
    form: {
        type: "radial", //would like this to eventually be AREA_TYPE["radial"] or akin to that
        behavior: "eruptive",
        data_config: {
            sprite: [
                "Images/spellnova_test.png", "Images/Abilities/simple_magic/spellbolt_test.png"
            ],
            duration: 0.75,
            trigger: 100,
            radius: 300, 
            base_scale: 0.25,
            max_scale: 1, 
            scale_incrementor: 0.25,
        }

    },
    effect: [
        {type: "damage", sub_type: "health", amount: 10},
        {type: "knockback", amount: 75},
        {type: "slow", duration: 25, amount: 0.9, persistence_type: MODIFIER_PERSISTENCE_TYPE.TEMPORAL},
        {type: "stun", duration: 10, persistence_type: MODIFIER_PERSISTENCE_TYPE.TEMPORAL},
        //{type: "fast", duration: 25, amount: 1.1},
        {type: "funnel", sub_type: "stamina", damage_type: {category: "sorcery", type: "ritual"}, duration: 10, amount: .02, ticks: 12},
        {type: "drain", sub_type: "mana", damage_type: {category: "sorcery", type: "ritual"}, duration: 10, amount: 1, ticks: 10},
        {type: "funnel", sub_type: "health", damage_type: {category: "sorcery", type: "ritual"}, duration: 10, amount: .01, ticks: 10}
        //{type: "slow", duration: 2500, amount: .9}
    ]
}

export const spellblast = {
    id:"spellblast",
    display_id: "Spell Blast",
    damage_type: {
        category: "sorcery",
        type: "arcane"
    },
    cooldown: 6,
    resource: [
        {type: "mana", amount: 40}
    ],
    required: [
        {type: "mana", amount: 40}
    ],
    form: {
        type: "radial",
        behavior: "static",
        data_config: {
            sprite: [
                "Images/spellnova_test.png", "Images/Abilities/simple_magic/spellbolt_test.png"
            ],
            duration: .75,
            radius: 200,
            base_scale: 1,
            max_scale: 1,
            scale_incrementor: 0.25
        }
    },
    effect: [
        {type: "damage", sub_type: "stamina", amount: 1},
        {type: "fast", duration: 15, amount: 1.5, persistence_type: MODIFIER_PERSISTENCE_TYPE.TEMPORAL}
    ]
}



//difference between restore and infuse, damage and leech are that damage and restore dont transfer the stat amount between the inflictor and inflictee, leech will take their hp and give it to you
//likewise, infuse will take your stat amount and give it to the inflicted, damage and restore's respective stat amounts are created, not transferred 

//DIRECT EFFECTS
// Damage: type, sub_type, amount
// Restore: type, sub_type, amount
// Leech: type, sub_type, damage_type, amount
// Infuse: type, sub_type, damage_type, amount


//MOVEMENT EFFECTS
// Knockback: type, amount
// Dash: type, amount

//EFFECT OVER TIME EFFECTS
// Drain: type, sub_type, damage_type(optional), duration, amount, ticks
// Funnel: type, sub_type, damage_type(optional), duration, amount, ticks
// ^Note, still undecided on if Funnel needs to have damage_type, even as a consideration; doesn't hurt to have, just incase of the odd spell



//TEMPORAL MODIFIER EFFECTS
// Fast: type, duration, amount, persistence_type: MODIFIER_PERSISTENCE.TEMPORAL
// Slow: type, duration, amount, persistence_type: MODIFIER_PERSISTENCE.TEMPORAL
// Stun: type, duration, persistence_type: MODIFIER_PERSISTENCE.TEMPORAL
