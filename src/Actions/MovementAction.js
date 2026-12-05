import Action from "./Action.js";
import { Position } from "../Utility.js";
import { withinBottomBounds, withinLeftBounds, withinRightBounds, withinTopBounds } from "../GameLogic/MovementLogic.js";
//import { gameObjectMasterArray } from "../Main.js";
import { gameObjectArray} from "../GameObject.js";
import { GAMEOBJECT_TYPE } from "../../data/biome_data/biome_type.js";
import { tileMapConfig } from "../GameLogic/MapLogic.js";
import { GAMEOBJECT_CONFIG } from "../../data/biome_data/gameobject_config.js";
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
            const playerOffSet = {
                x: tileMapConfig.tsize * ((1-PLAYER_CONFIG[player.type].scale.x)/2),
                y: tileMapConfig.tsize * ((1-PLAYER_CONFIG[player.type].scale.y)/2)
            }
            const objectOffSet = {
                x: tileMapConfig.tsize * ((1-GAMEOBJECT_CONFIG[object.type].scale.x)/2),
                y: tileMapConfig.tsize * ((1-GAMEOBJECT_CONFIG[object.type].scale.y)/2)

            }
            const playerCollisionFactor = {
                x:player.size.dw *PLAYER_CONFIG[player.type].collision_factor.x,
                y:player.size.dw *PLAYER_CONFIG[player.type].collision_factor.y
            }
            console.log(playerOffSet, objectOffSet)
            if(
                object.type !== GAMEOBJECT_TYPE.PORTAL &&
                player.position.x - tileMapConfig.tsize * ((1-PLAYER_CONFIG[player.type].scale.x)/2)  + player.size.dw *PLAYER_CONFIG[player.type].collision_factor.x  > object.position.x - tileMapConfig.tsize*(1-(GAMEOBJECT_CONFIG[object.type].scale.x))/2 &&  //was /3
                player.position.x  < object.position.x + object.size.dw*GAMEOBJECT_CONFIG[object.type].collision_factor.x && //was /1.5
                player.position.y + player.size.dh *PLAYER_CONFIG[player.type].collision_factor.y > object.position.y && //was /1.3
                player.position.y  < object.position.y + object.size.dh*GAMEOBJECT_CONFIG[object.type].collision_factor.y //was /1.5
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




