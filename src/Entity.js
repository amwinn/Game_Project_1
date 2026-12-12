import { Position, Size, Sprite } from "./Utility.js";
import { CREATURE_CONFIG } from "../data/entity_data/entity_config.js";
import { CREATURE_RENDER } from "../data/entity_data/entity_render.js";
import { CREATURE_TYPE } from "../data/entity_data/entity_type.js";
import { applyEffects } from "./AbilityLogic/AbilityEffect.js";
import { updateModifiers } from "./AbilityLogic/ModifierLogic.js";
import EffectOverTime from "./AbilityEntity/EffectOverTime.js";

export const meleeEntityArray = [];
export const rangedEntityArray = [];
export const entityArraysObject = {
    meleeEntityArray: meleeEntityArray,
    rangedEntityArray: rangedEntityArray
}


//File is still very much a work in progress, needs a lot of cleaning and refactoring, transfers to other gamelogic etc.

let enemySelfCollision;
let inRange;
export default class Entity {
    static melee = "melee";
    static mage = "mage";
    static forest_creature = CREATURE_TYPE.FOREST_CREATURE; //was "forest_creature"
    static greater_forest_creature = CREATURE_TYPE.GREATER_FOREST_CREATURE; //was "greater_forest_creature"
    constructor(type, role, position, size, velocity, cooldownTimer, cooldown) {
        this.type = type;
        this.role = role;
        this.target = null; //used in AbilityLogic to allow entity/player using unified castProjectile function, replaces destination with target rather than click pos
        //this.role = role;
        this.position = position;
        this.direction = "left"; // not yet used besides in determineSprite() and the temporary code in sprite manager funcs inside gamelogic.js
        this.size = size;
        this.velocity = velocity;
        this.cooldownTimer = cooldownTimer;
        this.cooldown = cooldown;
        this.sprite = new Sprite(CREATURE_RENDER[this.type].idle[this.direction][0], this.size.dw, this.size.dh)
        //this.sprite = this.determineSprite();
        this.base_speed = 100;
        this.speed = this.base_speed;
        this.modifiers = [];
        this.effectsOverTime = [];
        this.configReference = CREATURE_CONFIG[this.type];
        this.config = structuredClone(CREATURE_CONFIG[this.type]);
        this.stats = this.config.stats;
        this.stats.health.current = this.stats.health.default;
        this.stats.stamina.current = this.stats.stamina.default;
        this.stats.mana.current = this.stats.mana.default;
        this.defenses = this.config.defenses;
        
    }

    //was if(this.type === Entity.melee/mage), but changed to if(this.type === forest_sprite))
    //refactor at some point to be more abstract, as to allow more types of entities without more if statements
    //something like determineSprite(){return new Sprite(CREATURE_RENDER[THIS.TYPE].idle[this.direction][0, this.size.dw, this.size.dh]
    //obviously that only works if CREATURE_RENDER holds all of the different entity types such as skeleton, beastman, etc., etc., but something akin to that would be ideal
    determineSprite() {
        console.log(CREATURE_RENDER[this.type].idle[this.direction][0])
        if(this.type === CREATURE_TYPE.FOREST_CREATURE) {
            return new Sprite(CREATURE_RENDER[this.type].idle[this.direction][0], this.size.dw, this.size.dh);
        }
        if(this.type === CREATURE_TYPE.GREATER_FOREST_CREATURE) {
            return new Sprite(CREATURE_RENDER[this.type].idle[this.direction][0], this.size.dw, this.size.dh);   ///["stance_1"]["default"]
        }

    }

   
    updateMeleeEntity(renderer, entity, target, camera, deltaTime) { 
        this.target = target;
        updateModifiers(entity, deltaTime); //IMPORTED FROM APPLYEFFECTS WHILE TESTING
        entity.effectsOverTime.forEach((effect,i) =>{
            effect.update(deltaTime);
        })
        // updateActiveness(entity);
        //setSpeed(entity); //IMPORTED FROM APPLYEFFECTS WHILE TESTING
        inRange = this.entityRangeCheck(entity, target, 20 )
        if(inRange != true) { 
            const angle = Math.atan2(((target.position.y + target.size.dh/5) - this.position.y), ((target.position.x + target.size.dw/5) - this.position.x))  //the /5 for size x and size y are to make center of player sprite the target, not top left
            this.velocity.y = Math.sin(angle);
            this.velocity.x = Math.cos(angle);
        } 
        if(inRange === true) { 
            this.velocity.x = 0;
            this.velocity.y = 0;
        }

        this.position.x += this.velocity.x *this.speed *deltaTime;
        this.position.y += this.velocity.y *this.speed *deltaTime;
        
    }

    updateRangedEntity(renderer, entity, target, camera, deltaTime) {
        this.target = target;
        updateModifiers(entity, deltaTime);
        entity.effectsOverTime.forEach((effect,i) =>{
            effect.update(deltaTime);
        })
        //setSpeed(entity);
        inRange = this.entityRangeCheck(entity, target, 300);
        if (inRange === true && enemySelfCollision != true) {
            this.velocity.x = 0;
            this.velocity.y = 0;
        } else if(inRange != true) {
            const angle = Math.atan2(((target.position.y + target.size.dh/5) - this.position.y), ((target.position.x + target.size.dw/5) - this.position.x))
            this.velocity.y = Math.sin(angle);
            this.velocity.x = Math.cos(angle);
        }
        this.position.x = this.position.x + this.velocity.x *this.speed *deltaTime;
        this.position.y = this.position.y + this.velocity.y *this.speed *deltaTime;
        
    }


    entityRangeCheck(entity, target, range) {
        if(
            entity.position.x + entity.size.dw + range > target.position.x &&
            entity.position.x < target.position.x + target.size.dw + range &&
            entity.position.y + entity.size.dh + range > target.position.y &&
            entity.position.y < target.position.y + target.size.dh + range
        ) {
            return true;
        }
    }



    //if the enemy tries going out of bounds it will snap back
    enemyBounds(enemy, mapWidth, mapHeight) {

        if(enemy.position.x + enemy.size.dw >= mapWidth) {
            enemy.position.x -= 2;
        }
        if(enemy.position.x <= mapWidth-mapWidth) {
            enemy.position.x += 2;
        }
        if(enemy.position.y + enemy.size.dh >= mapHeight) {
            enemy.position.y -= 2;
        }
        if(enemy.position.y <= mapHeight - mapHeight) {
            enemy.position.y += 2;
        }

    }


}
