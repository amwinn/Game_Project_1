import { GAMEOBJECT_TYPE } from "./biome_type.js";
import { GAMEOBJECT_SUBTYPE } from "./biome_type.js";

//if subtypes such as ALPINE_TREE needs to be made, can be swapped in collision function (movementaction.js) and gameobjectcreation function (gamelogic.js)
export const GAMEOBJECT_TYPE_CONFIG = {
    [GAMEOBJECT_TYPE.BUSH]: {
       image_padding_offset: {x: .25, y: .10},
       scale: {x: .5, y: .5},
       collision_factor: {x: .5, y: .5}
    },
    [GAMEOBJECT_TYPE.PORTAL]: {
       image_padding_offset: {x: 0, y: 0},
       scale: {x: 1, y: 1},
       collision_factor: {x: .5, y: .5} //note portal collision factor doesnt matter until its connected to the portal collision func in gamelogic
    },
    [GAMEOBJECT_TYPE.ROCK]: {
       image_padding_offset: {x: 0, y: 0},
       scale: {x: 1, y: 1},
       collision_factor: {x: .5, y: .5}
    },
    [GAMEOBJECT_TYPE.SPAWNER]: {
       image_padding_offset: {x: 0, y: 0},
       scale: {x: 1, y: 1},
       collision_factor: {x: .5, y: .5}
    },
    [GAMEOBJECT_TYPE.TREE]: {
       image_padding_offset: {x: 0, y: 0},
       scale: {x: 1.1, y: 1.1},
       collision_factor: {x: .45, y: .5}
    }
    
}

export const GAMEOBJECT_SUBTYPE_CONFIG = {
   [GAMEOBJECT_TYPE.BUSH]: {
      [GAMEOBJECT_SUBTYPE[GAMEOBJECT_TYPE.BUSH].BUSH_FOREST]: {
         image_padding_offset: {x: .25, y: .10},
         scale: {x: .5, y: .5},
         collision_factor: {x: .5, y: .5}
      },
   },


   [GAMEOBJECT_TYPE.PORTAL]: {
      [GAMEOBJECT_SUBTYPE[GAMEOBJECT_TYPE.PORTAL].PORTAL_FOREST]: {
         image_padding_offset: {x: 0, y: 0},
         scale: {x: 1, y: 1},
         collision_factor: {x: .5, y: .5} //note portal collision factor doesnt matter until its connected to the portal collision func in gamelogic
      },

   },

   [GAMEOBJECT_TYPE.ROCK]: {
      [GAMEOBJECT_SUBTYPE[GAMEOBJECT_TYPE.ROCK].ROCK_FOREST]: {
         image_padding_offset: {x: 0, y: 0},
         scale: {x: 1, y: 1},
         collision_factor: {x: .5, y: .5}
      },
   },

   [GAMEOBJECT_TYPE.SPAWNER]: {
      [GAMEOBJECT_SUBTYPE[GAMEOBJECT_TYPE.SPAWNER].SPAWNER_FOREST]: {
         image_padding_offset: {x: 0, y: 0},
         scale: {x: 1, y: 1},
         collision_factor: {x: .5, y: .5}
      },
   },


   [GAMEOBJECT_TYPE.TREE]: {
      [GAMEOBJECT_SUBTYPE[GAMEOBJECT_TYPE.TREE].TREE_ALPINE]: {
         image_padding_offset: {x: .2, y: 0},
         scale: {x: 3, y: 3},
         collision_factor: {x: .5, y: .7}
      },
      [GAMEOBJECT_SUBTYPE[GAMEOBJECT_TYPE.TREE].TREE_ALPINE_SMALL]: {
         image_padding_offset: {x: .2, y: 0},
         scale: {x: 1.3, y: 1.3},
         collision_factor: {x: .5, y: .7}
      },
      [GAMEOBJECT_SUBTYPE[GAMEOBJECT_TYPE.TREE].TREE_FOREST]: {
         image_padding_offset: {x: 0, y: 0},
         scale: {x: 1.2, y: 1.2},
         collision_factor: {x: .45, y: .5}
      },
      [GAMEOBJECT_SUBTYPE[GAMEOBJECT_TYPE.TREE].TREE_SWAMP]: {
         image_padding_offset: {x: .25, y: 0},
         scale: {x: 2, y: 2},
         collision_factor: {x: .5, y: .6}
      },
      
   }
}