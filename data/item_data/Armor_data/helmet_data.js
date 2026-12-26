import { PAPERDOLL_TYPE } from "../../paperdoll_data/paperdoll_type.js";
import { PHRYGIAN_CAP_ICON, PHRYGIAN_CAP_RENDER } from "./helmet_render.js";


export const phrygian_cap = {
    id:"phrygian_cap",
    display_id: "Phrygian Cap",
    school_type: { //essentially this is what school the weapon unlocks, if i go that route
        category: "sorcery",
        type: "ritual"
    }, //for the primary/default ability that comes with the staff? might not need cooldown
    required: [], //again, might not need, paring is easier than inserting so just placed it here for now
    durability: {
        default: 100,
        max: 100,
        min: 0
    },
    form: {
        type: "helmet",
        sub_type: "helmet",
        slot_primary: PAPERDOLL_TYPE.HELMET,
        slot_secondary: PAPERDOLL_TYPE.HELMET, //maybe null if two hand? or can be either hand but no other item in other hand
        data_config: {
            icon_sprite: PHRYGIAN_CAP_ICON,
            render: PHRYGIAN_CAP_RENDER,
            //no size in data, think it will have to be tied to player size in order to "snap" the weapon into the right position/place
        },
    },
    effect: [], //this is essentially the modifications, to attributes, defenses, resources, abilities, etc.
}