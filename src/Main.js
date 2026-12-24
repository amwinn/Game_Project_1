import Camera from "./Camera.js";
import { meleeEntityArray, rangedEntityArray } from "./Entity.js";
import Player from "./Player.js"; //gives error if i use capital P????
import RenderLogic from "./RenderLogic.js";
// import { deadTreeObjectArray, portalObjectArray, rockObjectArray, treeObjectArray, bushObjectArray} from "./GameObject.js";
// import { spawnerArray } from "./Spawner.js";
import { ability_repository } from "../data/ability_data/ability_repository.js";
import { weapon_data } from "../data/item_data/weapon_data.js";
import { castEntityProjectile, castProjectile } from "./AbilityLogic/AbilityLogic.js";
import GameLogic from "./GameLogic/GameLogic.js";
import InputLogic from "./Input/InputLogic.js";
import { inputState } from "./Input/InputState.js";
import { Position, Size } from "./Utility.js";

import { tileMapConfig } from "./GameLogic/MapLogic.js";

import { loadUI } from "./UserInterface/UserInterface.js";
import { fillBar } from "./UserInterface/Vitals.js"
import { PLAYER_CONFIG } from "../data/entity_data/entity_config.js";
import { PLAYER_TYPE } from "../data/entity_data/entity_type.js";
import { createInventoryContainer } from "./UserInterface/ContainerInterface.js";





//******************************************************************************INITIAL GUIDANCE******************************************************************************
//firstly, ctrl and - will zoom out on code and side bars, ctrl and + will zome in, we are one increment zoomed in, so to go default hit ctrl and -
//to add curor to multiple lines, ctrl alt up/down, alt click to selectively do so
//to rename classes and class instances, select, right click, and rename symbol (f2)
//gameMap is canvas size
//screenSize is monitor size
//this. is the class, so this.x, would be a template in the class, for its instance's x position. this. for Player player would be player.x, etc.
//****************************************************************************************************************************************************************************

// immediate to do:
// look into moving mapWidth/mapHeight to mapDB.js, place  in the tilemap object perhaps? can also create new object mapSize {w: whatever * whatever, h: whatever * whatever}

document.body.style.cursor = "cell";
//document.body.style.cursor = "none" will hide it, will need if implementing own

//Canvas / Context
export const game = document.getElementById("gameCanvas");
const renderer = game.getContext("2d");
export const gameUI = document.getElementById("gameUI"); //would prefer this in userinterface.js but it was circular dependency


//Screensize
export const screenSize = {width: window.innerWidth, height: window.innerHeight};

//Sets total canvas size, not used atm
game.width = 8000//3328;  //canvas size, not used atm
game.height = 4000//1792; //canvas size, not used atm
//temp test start
const audio = new Audio("Audio/changeOfSpirit1.wav");
//temp test end
//DEPENDENCIES
//let mapData = new MapData();
let camera = new Camera(0,0, new Size(screenSize.width,screenSize.height));

export const test_item_array = [];
// export const gameObjectMasterArray = [
//     rockObjectArray,
//     bushObjectArray,
//     treeObjectArray,
//     portalObjectArray,
//     deadTreeObjectArray,
//     spawnerArray
// ];


export const testItemMap = new Map(weapon_data.map(item => [item.id, item]));

//below is not yet used, would need to implement another forEach layer into the projectileEntity function at GameLogic.js
export const enemyMasterArray = [
    meleeEntityArray,
    rangedEntityArray
];

const playerPosition = new Position(null, null); // was screenSize.width/2, screenSize.height/2 but it is overwritten anyways in gamelogic on init
const playerSize = new Size(tileMapConfig.tsize * PLAYER_CONFIG[PLAYER_TYPE.PLAYER].scale.x, tileMapConfig.tsize * PLAYER_CONFIG[PLAYER_TYPE.PLAYER].scale.y); //both were /1.5
const player = new Player(playerPosition, playerSize);

//DEPENDENTS
const renderLogic = new RenderLogic(camera, player); //originally objectMap, changed to map, easier to type and more concise
const gameLogic = new GameLogic(camera, player);//need to run main method in main loop
const inputLogic = new InputLogic(gameLogic, camera, player);


export const projectilesArray = [];
export const radialArray = [];

export const dataSet = {
    eruptiveArray: radialArray,
    projectilesArray: projectilesArray,
    radialArray: radialArray,
    cursorData: inputState
}


//temporary function to display mana, ui will be after ability system and inventory/item system
// function displayVitals(player) {
//     renderer.font = "40px Chaucer";
//     renderer.fillStyle = "DeepSkyBlue";

//     renderer.fillText(
//         `MANA: ${player.stats.mana.current}/${player.stats.mana.max}`,
//         25,
//         50
//     );
// }

function displayControls() {
    renderer.font = "20px Chaucer";
    //renderer.textAlign = "center"; //only need if centering on screen, putting in bottom left corner for now
    renderer.fillStyle = "GhostWhite"; //BurlyWood was first choice but was somewhat hard to see
    renderer.fillText(
        'CONTROLS', 25, screenSize.height - 125
    );
    renderer.fillText(
        'Q: Nova', 25, screenSize.height - 100
    );
    renderer.fillText(
        'T: Blast', 25, screenSize.height - 75
    );
    renderer.fillText(
        'Click/E: Mana Drain', 25, screenSize.height - 50
    );
    renderer.fillText(
        'B: Backpack Toggle', 25,  screenSize.height -25
    );
    renderer.textAlign = "left" //resetting it for the displayVitals func
}

//this was rendering a MOVING loot bag that was moving off map, crazy;; already had a render func for items in renderlogic.js
// function renderLoot(renderer) {
//     test_item_array.forEach((item, i) => {
//        renderer.drawImage(item.sprite.image, item.x-camera.x, item.y-camera.x, 64, 64);
//     });
// }
createInventoryContainer(player, player.backpack);
export const userInterface = loadUI();
let lastTime = null;
function gameLoop(){

    //console.log(BIOME_CONFIG)
    //temp test start
    audio.volume = .2;
    //audio.play();
    //temp test end, remove once confirmed working on other pcs
    let currentTime = performance.now();
    if(lastTime === null) {
        lastTime = currentTime;
    }
    //clamping with min so that it stops teleporting entitied outside of map bounds if i alt tab
    const deltaTime = Math.min((currentTime - lastTime) /1000, .10);
    //const deltaTime = (currentTime - lastTime) /1000;//REMINDER, MEASURED IN SECONDS, BECAUSE WE /1000 TO CONVERT MILLISECONDS TO SECONDS
    lastTime = currentTime;
    renderer.clearRect(0,0, game.width, game.height);
    gameLogic.mapHandler(deltaTime);
    //gameLogic.movementLogicUpdate(deltaTime); //now called in gamelogic, using a function imported from MovementLogic.js, also split into AnimationLogic.js
    //movementLogicUpdate(player);
    //player.setPreviousPosition();
    gameLogic.spawnLogicUpdate(deltaTime);
    //temp spot start
    inputState.cursor.world.x = inputState.cursor.screen.x + camera.x;
    inputState.cursor.world.y = inputState.cursor.screen.y + camera.y;
    //temp spot end
    //renderLoot(renderer); //temp spot while testing, move to renderLogic eventually
    renderLogic.renderHandler(renderer);
    //displayVitals(player);
    displayControls();
    inputLogic.executeInput(deltaTime);

    meleeEntityArray.forEach((entity, index) => {  
        entity.updateMeleeEntity(renderer, entity, renderLogic.player, renderLogic.camera, deltaTime);
        entity.enemyBounds(entity, renderLogic.mapWidth, renderLogic.mapHeight);
        if(entity.stats.health.current <= entity.stats.health.min) {
            meleeEntityArray.splice(index, 1)
        }
    })

    rangedEntityArray.forEach((entity, index) => {
        entity.updateRangedEntity(renderer, entity, renderLogic.player, renderLogic.camera, deltaTime);
        entity.enemyBounds(entity, renderLogic.mapWidth, renderLogic.mapHeight);
        if(entity.stats.health.current <= entity.stats.health.min) {
            rangedEntityArray.splice(index, 1);
        }
        if(entity.cooldownTimer <= 0) {
            castProjectile(ability_repository.simple_magic["spellbolt"], entity, dataSet);
            //castEntityProjectile(dataSet, entity, renderLogic.player, ability_repository.simple_magic["spellbolt"]); //dataSet was projectilesArray, slowly conglomerating with player cast logic
            //castProjectile(ability_repository["spellbolt"], enemy, dataSet)
            entity.cooldownTimer = entity.cooldown
            entity.stats.mana.current -= 10;
        }
        entity.cooldownTimer -=deltaTime;
    })

    projectilesArray.forEach((projectile, projectileIndex) => {
        projectile.updateProjectile(renderer, renderLogic.camera, deltaTime);
        projectile.projectileBounds(projectile, renderLogic.mapWidth, renderLogic.mapHeight, projectileIndex, projectilesArray);
    })   

    // entityProjectilesArray.forEach((enemyProjectile, enemyProjectileIndex) => {
    //     enemyProjectile.updateProjectile(renderer, renderLogic.camera);
    //     enemyProjectile.projectileBounds(enemyProjectile, renderLogic.mapWidth, renderLogic.mapHeight, enemyProjectileIndex, entityProjectilesArray);
    // })
    player.update(player, deltaTime);
    requestAnimationFrame(gameLoop);

}

//Simple prototype for testing projectiles
//Temporary position until spell spell and ability logic are properly added and structured
//keeping incase need to revert from the new implementation within ProjectileAction and InputLogic
// gameMap.addEventListener("click", (e) => {
//     const angle = Math.atan2((e.clientY -20) - (renderLogic.player.position.y +50 - camera.y), (e.clientX-20) - (renderLogic.player.position.x +32 - camera.x));
//     const velocity = {x: Math.cos(angle)*3, y: Math.sin(angle)*3};
//     const size = new Size(30,30);
//     const position = new Position(renderLogic.player.position.x + 32 , renderLogic.player.position.y + 50);// the +32 and +50 offsets may need adjusted
//     projectilesArray.push(new Projectile(Projectile.playerProjectile, position, size, velocity)); 
// })


gameLoop();

