import { Sprite } from "../../src/Utility.js"
import { MODIFIER_PERSISTENCE_TYPE } from "../ability_entity_data/ability_entity_type.js"
import { EFFECT_SUB_TYPE, EFFECT_TYPE } from "../effect_data/effect_type.js"
import { PAPERDOLL_TYPE } from "../paperdoll_data/paperdoll_type.js"
import { GNARLED_STAFF_ICON, GNARLED_STAFF_RENDER } from "./staff_render.js"

//removed cooldown key because it would just go into the ability data of the ability that is triggered
export const gnarled_staff = {
    id:"gnarled_staff",
    display_id: "Gnarled Staff",
    school_type: { //essentially this is what school the weapon unlocks, if i go that route
        category: "nature",
        type: "wild"
    }, //for the primary/default ability that comes with the staff? might not need cooldown
    required: [], //again, might not need, paring is easier than inserting so just placed it here for now
    durability: {
        default: 100,
        max: 100,
        min: 0
    },
    form: {
        type: "staff",
        sub_type: "two-hand",
        slot_primary: PAPERDOLL_TYPE.RIGHT_HAND,
        slot_secondary: PAPERDOLL_TYPE.LEFT_HAND, //maybe null if two hand? or can be either hand but no other item in other hand
        data_config: {
            icon_sprite: GNARLED_STAFF_ICON,
            render: GNARLED_STAFF_RENDER,
            //no size in data, think it will have to be tied to player size in order to "snap" the weapon into the right position/place
        },
    },
    effect: [
        {type: "stat", sub_type: "mana", amount: 20},
        {type: EFFECT_TYPE.STAT_MAX, sub_type: EFFECT_SUB_TYPE.MANA, amount: 50, peristence_type: MODIFIER_PERSISTENCE_TYPE.CONDITIONAL}
    ], //this is essentially the modifications, to attributes, defenses, resources, abilities, etc.
}
//for effects; brainstorm formats and types:
//type: "stat", sub_type: health, amount: 50
//type: "stat", sub_type: stamina, amount: -25
// need to figure out how to determine difference between temporary effects with duration such as buffs and debuffs, conditional effects (as long as item is equppied, as long as spell is learned, etc.)
//can also have a descr key with value of what to show on the item art, such as
//type: "stat", sub_type: health, amount: 50, descr: "+50 health"
//type: "attribute", sub_type:"wisdom", amount: 4, descr: "+4 wisdom"


//could make new effect types, called "modify_stat", "modify_max_stat", sub_type will be the stat itself, such as "health", "stamina", "mana"
//persistence_type can be any MODIFIER_PERSISTENCE_TYPE











// for reference only, trying to keep similar data structures where able
export const frostbolt = {
    id:"frostbolt",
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
            speed: 5,
            scale: 1.25 //not sure if i really need, just incase for dynamic size or something, remove if doesnt come to fruition
        },
    },
    effect:[
        {type: "damage", amount: 5},
        {type: "slow", duration: 10, amount: 0.3},
        {type: "drain", sub_type: "health", duration:10, amount:2, ticks: 5}
    ]

}






















export const weapon_data  = [
    {
        id: 1,
        name: "bronze_2handed_sword",
        sprite_default: new Sprite("Images/draft_loot_bag1.png"),
        sprite_right: null,
        sprite_left: null,
        physical_attack:5,
        magic_attack: 5,
        speed:5,
        magnitude:5
    },

    {
        id: 2,
        name:"bronze_1handed_mace",
        sprite_default: null,
        sprite_right: null,
        sprite_left: null,
        physical_attack:5,
        magic_attack: 5,
        speed:5,
        magnitude:5
    }

    // {
    //     // id: 3,
    //     // name:"bronze_round_shield",
    //     // sprite_default:,
    //     // sprite_right:,
    //     // sprite_left:,
    //     // physical_attack:,
    //     // magic_attack: ,
    //     // speed:,
    //     // magnitude:
    // },


    // {
    //     // id: 4,
    //     // name:"bronze_etched_staff",
    //     // sprite_default:,
    //     // sprite_right:,
    //     // sprite_left:,
    //     // physical_attack:,
    //     // magic_attack: ,
    //     // speed:,
    //     // magnitude:
    // },

    // {
    //     // id: 5,
    //     // name:"gnarled_wooden_staff",
    //     // sprite_default:,
    //     // sprite_right:,
    //     // sprite_left:,
    //     // physical_attack:,
    //     // magic_attack: ,
    //     // speed:,
    //     // magnitude:
    // }

]
