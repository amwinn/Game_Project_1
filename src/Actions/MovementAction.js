import Action from "./Action.js";
import { Position } from "../Utility.js";
import { withinBottomBounds, withinLeftBounds, withinRightBounds, withinTopBounds } from "../GameLogic/MovementLogic.js";
//import { gameObjectMasterArray } from "../Main.js";
import { gameObjectArray} from "../GameObject.js";
import { GAMEOBJECT_TYPE, GAMEOBJECT_SUBTYPE } from "../../data/biome_data/biome_type.js";
import { tileMapConfig } from "../GameLogic/MapLogic.js";
import { GAMEOBJECT_TYPE_CONFIG, GAMEOBJECT_SUBTYPE_CONFIG } from "../../data/biome_data/gameobject_config.js";
import { PLAYER_CONFIG } from "../../data/entity_data/entity_config.js";

export default class MovementAction extends Action {

    static up = "up";
    static down = "down";
    static left = "left";
    static right = "right";
    constructor(direction) {
        super();
        this.direction = direction;
    }


    moveUp(character, deltaTime) {
        character.position.y += character.velocity.y * character.speed *deltaTime;
        character.direction = "up";
        //console.log(" is moving up");
    }

    moveDown(character, deltaTime) {
        character.position.y += character.velocity.y * character.speed *deltaTime;
        character.direction = "down";
        //console.log(" is moving down");
        
    }

    moveLeft(character, deltaTime) {
        character.position.x += character.velocity.x * character.speed *deltaTime;
        character.direction = "left";
        character.animationDirection = "left";
        //console.log(" is moving left");

    }

    moveRight(character, deltaTime) {
        character.position.x += character.velocity.x * character.speed *deltaTime;
        character.direction = "right";
        character.animationDirection = "right";

        //console.log(" is moving right");
    }


    playerObjectCollision(player, array) {
        array.forEach((object, objectIndex) => {
            if(object.type === GAMEOBJECT_TYPE.PORTAL) {return;}
            const playerOffset = {
                x: tileMapConfig.tsize *  PLAYER_CONFIG[player.type].image_padding_offset.x,
                y: tileMapConfig.tsize *  PLAYER_CONFIG[player.type].image_padding_offset.y
            }
            const objectOffset = {
                // x: tileMapConfig.tsize * GAMEOBJECT_TYPE_CONFIG[object.type].image_padding_offset.x,
                // y: tileMapConfig.tsize * GAMEOBJECT_TYPE_CONFIG[object.type].image_padding_offset.y
                x: tileMapConfig.tsize * GAMEOBJECT_SUBTYPE_CONFIG[object.type][object.subType].image_padding_offset.x,
                y: tileMapConfig.tsize * GAMEOBJECT_SUBTYPE_CONFIG[object.type][object.subType].image_padding_offset.y

            }
            const playerCollisionFactor = {
                x:player.size.dw *PLAYER_CONFIG[player.type].collision_factor.x,
                y:player.size.dh *PLAYER_CONFIG[player.type].collision_factor.y
            }
            const objectCollisionFactor = {
                // x:object.size.dw *GAMEOBJECT_TYPE_CONFIG[object.type].collision_factor.x,
                // y:object.size.dh *GAMEOBJECT_TYPE_CONFIG[object.type].collision_factor.y
                x: tileMapConfig.tsize * GAMEOBJECT_SUBTYPE_CONFIG[object.type][object.subType].collision_factor.x,
                y: tileMapConfig.tsize * GAMEOBJECT_SUBTYPE_CONFIG[object.type][object.subType].collision_factor.y
            }
            //TODO: CHANGE OBJECT OFFSET TO BE THE TILE_SIZE_OFFSET.X/Y, AND THEN RENAME IT IN CONFIGS SINCE ITS NOT USED

            //player collision factor x dictates padding on left side of object, right side of player | player collision y dictates padding on top of object, bottom of player
            //object collision factor x dictates padding on right side of object, left side of player | object collision y dictates padding on botton of object, top of player
            if(
                player.position.x   + playerCollisionFactor.x  > object.position.x - objectOffset.x &&
                player.position.x - playerOffset.x  < object.position.x + objectCollisionFactor.x &&
                player.position.y + playerCollisionFactor.y > object.position.y - objectOffset.y &&
                player.position.y - playerOffset.y < object.position.y + objectCollisionFactor.y
            ) {
                switch(player.direction) {

                    case "up":
                        player.position.y = player.previousPosition.y;
                        break;
                    case "down":
                        player.position.y = player.previousPosition.y;
                        break;
                    case "left":
                        player.position.x = player.previousPosition.x;
                        break;
                    case "right":
                        player.position.x = player.previousPosition.x;
                        break;

                    }
            }
        })
    }



    process(gameLogic, character, deltaTime) {
        character.setPreviousPosition();
        //MUST BE THIS.DIRECTION, NOT CHARACTER.DIRECTION, CHAR IS NOT INSTANCE OF CLASS, THIS. IS THE TEMPLATE FOR INSTANCE, THE PLACEHOLDER.
        if(this.direction === MovementAction.up && withinTopBounds(character)) { //was gamelogic.withinXbounds(char, gamelogic.mapw, gamelogic.maph)
            this.moveUp(character, deltaTime);
            this.playerObjectCollision(character, gameObjectArray);
            //this.playerObjectCollision(character, gameObjectMasterArray);
        }
        else if(this.direction === MovementAction.down && withinBottomBounds(character)) { //was gamelogic.withinXbounds(char, gamelogic.mapw, gamelogic.maph)
            this.moveDown(character, deltaTime);
            this.playerObjectCollision(character, gameObjectArray);
            //this.playerObjectCollision(character, gameObjectMasterArray);
        }
        else if(this.direction === MovementAction.left && withinLeftBounds(character)) { //was gamelogic.withinXbounds(char, gamelogic.mapw, gamelogic.maph)
            this.moveLeft(character, deltaTime);
            this.playerObjectCollision(character, gameObjectArray);
            //this.playerObjectCollision(character, gameObjectMasterArray);
        }
        else if(this.direction === MovementAction.right && withinRightBounds(character)) { //was gamelogic.withinXbounds(char, gamelogic.mapw, gamelogic.maph)
            this.moveRight(character, deltaTime);
            this.playerObjectCollision(character, gameObjectArray);
            //this.playerObjectCollision(character, gameObjectMasterArray);
        }

    }


}




