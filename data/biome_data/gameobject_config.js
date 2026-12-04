import { GAMEOBJECT_TYPE } from "./biome_type.js";


export const GAMEOBJECT_CONFIG = {
    [GAMEOBJECT_TYPE.BUSH]: {
       tile_size_offset: {x: .25, y: .25},
       render_factor: {x: .5, y: .5},
       collision_factor: {x: .5, y: .5}
    },
    [GAMEOBJECT_TYPE.PORTAL]: {
       tile_size_offset: {x: 0, y: 0},
       render_factor: {x: 1, y: 1},
       collision_factor: {x: 1, y: .7}
    },
    [GAMEOBJECT_TYPE.ROCK]: {
       tile_size_offset: {x: 0, y: 0},
       render_factor: {x: 1, y: 1},
       collision_factor: {x: .5, y: .7}
    },
    [GAMEOBJECT_TYPE.SPAWNER]: {
       tile_size_offset: {x: 0, y: 0},
       render_factor: {x: 1, y: 1},
       collision_factor: {x: 1, y: .7}
    },
    [GAMEOBJECT_TYPE.TREE]: {
       tile_size_offset: {x: 0, y: 0},
       render_factor: {x: 1, y: 1},
       collision_factor: {x: .5, y: .7}
    }
    
}