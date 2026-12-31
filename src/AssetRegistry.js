import { CREATURE_RENDER, PLAYER_RENDER } from "../data/entity_data/entity_render.js";
import { BIOME_RENDER } from "../data/biome_data/biome_render.js";
import { Sprite } from "./Utility.js";
import { GNARLED_STAFF_RENDER } from "../data/item_data/staff_render.js";
import { PAPERDOLL_TYPE } from "../data/paperdoll_data/paperdoll_type.js";
import { phrygian_cap } from "../data/item_data/Armor_data/helmet_data.js";
import { PHRYGIAN_CAP_RENDER } from "../data/item_data/Armor_data/helmet_render.js";
import { PHRYGIAN_ROBE_RENDER } from "../data/item_data/Armor_data/chest_render.js";
//import all sprite paths here perhaps?
//can act sort of as a registry akin to the spell registry

//array and objects iterated using different words
//for (const key in object)
//for (const item of array)

//temp export version to test player caching
//imported and directly used in AnimationLogic.js, was in Gamelogic.js before splitting up the big GLogic
export function loadEntityRenders(data) {
    const renderGroup = {};
    for(const animationState in data) {
        renderGroup[animationState] = {};
        for(const direction in data[animationState]) {
            renderGroup[animationState][direction] = [];
            for(const imagePath of data[animationState][direction]) {
                renderGroup[animationState][direction].push(
                    new Sprite(imagePath, null, null)
                );
            }
        }
    }
    return renderGroup;
}

export function loadBiomeRenders(data) {
    const renderGroup = {};
    for (const grouping in data) {
        renderGroup[grouping] = {};
        for(const obj in data[grouping]) {
            renderGroup[grouping][obj] = new Sprite(data[grouping][obj], null, null);
        }
    }
    return renderGroup;
}

export const biomeSprites = loadBiomeRenders(BIOME_RENDER);
export const playerSprites = loadEntityRenders(PLAYER_RENDER);
export const forestCreatureSprites = loadEntityRenders(CREATURE_RENDER["forest_creature"]);
export const greaterForestCreatureSprites = loadEntityRenders(CREATURE_RENDER["greater_forest_creature"]);

function findRenderGroup(entity) {
    
}
export const paperdollRenders = {
    [PAPERDOLL_TYPE.HELMET]: loadEntityRenders(PHRYGIAN_CAP_RENDER),
    [PAPERDOLL_TYPE.CHEST]: loadEntityRenders(PHRYGIAN_ROBE_RENDER),
    [PAPERDOLL_TYPE.RIGHT_HAND]: loadEntityRenders(GNARLED_STAFF_RENDER),
}
//export const handRightSprites = loadEntityRenders(GNARLED_STAFF_RENDER);

//WIP //make sure not to call in a loop function, only call once, can update each slot on equip/unequip
function createPaperdollRenderGroups(entity) {
    const paperdoll = entity.paperdoll;
    const paperdollRenders = {}; //return this
    for(const slot in paperdoll) {
        const item = paperdoll[slot];
        if(item === null) {continue;}
        paperdollRenders[slot] = loadEntityRenders(item.itemData.form.data_config.render);
    }
    return paperdollRenders;
}

//WIP
export function updatePaperdollRenders(paperdoll, paperdollRenders, slot, item) {
    //for const slot of paperdoll if slot === null paperdollRenders[slot], delete paperdollRenders[slot]
    //paperdollRenders[slot] = loadEntityRenders(item.itemData.form.data_config.render);
}

//when a new item is equipped during equipAction, can do slot = getEquipSlot, then paperdollRenders[equipSlot] = loadEntityRenders(item.itemData.form.data_config.render); or something akin to this










// export default class AssetRegistry {
//     constructor() {
//         this.registry = [];
//     }

//     //registerImageObject() something like this could automatically create an image/sprite() obejct?
//     //would need an array or object to store the images in

// //might not use the loadImageGroup, might instead keep the two separate, loadEntityRenders(), loadGameObjectRenders()
//     loadImageGroup(entityData, gameObjectData) {
//         loadEntityRenders(entityData)
//         //loadGameObjectRenders(gameObjectData)

//     }
//     loadGameObjectRenders(data) {
//         const renderGroup = {};
//         for (const grouping in data) {
//             renderGroup[grouping] = {};
//             for(const obj in data[grouping]) {
//                 renderGroup[grouping][obj] = new Sprite(data[grouping][obj], null, null);
//             }
//         }
//         return renderGroup;
//     }
// //pseudo code below
// //for entities, function called twice, loadEntityRenders(ENTITY_RENDERS[CREATURE_TYPE.FOREST_CREATURE]) and loadEntityRenders(ENTITY_RENDERS[CREATURE_TYPE.GREATER_FOREST_CREATURE])
// //for entities, key hierarchy is state, direction, item hierarchy is simply item of data[state][direction]
// //for const state in data 
// //for const direction in data[state]
// //for const item of data[state][direction] new Sprite()
//     loadEntityRenders(data) {
//         const renderGroup = {};
//         for(const animationState in data) {
//             renderGroup[animationState] = {};
//             for(const direction in data[animationState]) {
//                 renderGroup[animationState][direction] = [];
//                 for(const imagePath of data[animationState][direction]) {
//                     renderGroup[animationState][direction].push(
//                         new Sprite(imagePath, null, null)
//                     );
//                 }
//             }
//         }
//         return renderGroup;
//     }

//     unloadImageGroup(group) {
//         //destroy image objects when swapping map
//         //no need to actually utilize yet until many more images are added to the images folder - currently few enough to all be loaded at once 
//     }



// }



//updated brainstorm 3:
//now leaning towards multiple instances of AssetRegistry, such as biomeAssetRegistry, globalAssetRegistry, etc.
//does AssetRegistry class have a list of all data files that it would possibly need at runtime?
//for example, has all biome data, so const uncachedRegistry= {swamp: {SWAMP_OBJECT_RENDER, SKELETON_RENDER}, forest: {FOREST_OBJECT_RENDER, CREATURE_RENDER}}
//under constructor this.registry = [] or something akin to this
//then biomeAssetRegistry.changeBiome(load, unload) would yield biomeAssetRegistry.changeBiome(uncachedRegistry[new_biome], biomeAssetRegistry.registry)
//if keeping as one single instance, could just have a manager function that calls as such
//forest_creatureSprites = loadEntityRenders(CREATURE_RENDER["forest_creature"]);
//greater_forest_creatureSprites = loadEntityRenders(CREATURE_RENDER["greater_forest_creature"]);
//player_sprites = loadEntityRenders(spriteData_player)
//in this situation all sprite data would be cached at once, even biomes that are not the current map; would have assetRegistry.swamp_objects, assetRegistry.forest_objects etc.




//updated brainstorm 2:
//will have one single instance of AssetRegistry
//will do assetRegistry.loadImageGroup(Swamp) for example
//loadImageGroup() function could possibly call two other functions, such as loadGameObjectAssets(FOREST_OBJECTS from gameObject_render.js) and loadEntityAssets(FOREST_CREATER from entity_render.js)








//general brainstorm 1
//will need to have a function that acts as a factory of sorts, creating image objects with sprite paths
//these objects can remain dormant and not used until attached to player.sprite, entity.sprite etc., during spriteManagement due to movement etc.
//some research shows that there could be a static obejct that will hold all the image objects, not sure if i like that though
//could separate image objects into related objects, such as player_Assets/playerAssets et., something akin to that
