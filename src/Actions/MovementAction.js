import Action from "./Action.js";
import { Position } from "../Utility.js";
import { withinBottomBounds, withinLeftBounds, withinRightBounds, withinTopBounds } from "../GameLogic/MovementLogic.js";
//import { gameObjectMasterArray } from "../Main.js";
import { gameObjectArray} from "../GameObject.js";
import { GAMEOBJECT_TYPE } from "../../data/biome_data/biome_type.js";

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
            if(
                object.type !== GAMEOBJECT_TYPE.PORTAL &&
                player.position.x  + player.size.dw/3  > object.position.x &&  
                player.position.x   < object.position.x + object.size.dw/1.5 && 
                player.position.y + player.size.dh/1.3 > object.position.y && 
                player.position.y   < object.position.y + object.size.dh/1.5 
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




