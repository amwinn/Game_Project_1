import { inputState } from "../Input/InputState.js";
import { Position, Size, Sprite } from "../Utility.js";
import Projectile from "../AbilityEntity/Projectile.js";
import Area from "../AbilityEntity/AreaOfEffect.js";
import { radialArray } from "../Main.js";
import { ABILITY_ENTITY_TYPE } from "../../data/ability_entity_data/ability_entity_type.js"

export function castAbility(ability, source, dataSet){
    let form = ability.form.type;
    switch(form) {
        case "projectile":
            castProjectile(ability, source, dataSet);
            break;
        // case "radial":
        //     castRadial(ability, source, dataSet);
        //     break;
        case "radial":
            castRadial(ability, source, dataSet);
            break;
    }
}



//is this better or worse than just putting the code inside the switch? tentative on it, can always switch back easily
export function castProjectile(ability, source, dataSet) {
    let destination = {
        x: source.target ? source.target.position.x + source.target.size.dw /2 : dataSet.cursorData.cursor.world.x,
        y: source.target ? source.target.position.y + source.target.size.dh /2 : dataSet.cursorData.cursor.world.y
    }
    const vectorX = (destination.x - (source.position.x + source.size.dw/2));
    const vectorY = (destination.y - (source.position.y + source.size.dh/2));
    const distance = Math.sqrt(((vectorX**2) + (vectorY**2)));
    if(distance === 0) {
        return; //incase target is at source center
    }
    const velocity = {x:(vectorX/distance), y:(vectorY/distance)};
    // const radius = ability.form.data_config.radius;
    const size = new Size(ability.form.data_config.radius*2, ability.form.data_config.radius*2); //change to not be hardcoded, will need to refactor tilemap to be outside of mapdb class
    // const x = (dataSet.cursorData.cursor.world.x) - (source.position.x + source.size.dw/2); //was originally target. source.position.x + +32, and both cursor.y and .x were -20 instead of -5, still havent fixed that portion
    // const y = (dataSet.cursorData.cursor.world.y) - (source.position.y + source.size.dh/2); //was originally source.position.y +50
    //const angle = Math.atan2(y, x); // removed (y + camera.y, x + camera.x) and moved to const x and y values above; revert if any bug appears
    //const velocity = {x: Math.cos(angle)*5, y: Math.sin(angle)*5};
    const position = new Position(source.position.x + source.size.dw /2, source.position.y + source.size.dh /2); //was +32, +50
    dataSet.projectilesArray.push(new Projectile(ABILITY_ENTITY_TYPE.PROJECTILE, ability, source, position, velocity, new Sprite(ability.form.data_config.sprite, size.dw, size.dh) ));
    //perhaps move the below somewhere else, or make an "applyCost()" function akin to the applyEffects(), especially if introducing passives that reduce cost etc.
    ability.resource.forEach((resource,index) => {
        source[resource.type] -= resource.amount;
    });
}

//not yet ready, need to remove enemyProjectile, just have projectilesArray, conform the castEntityProjectile parameters to the castProjectile
//dataSet.projectilesArray.push was just array.push
export function castEntityProjectile(dataSet, source, target, ability) {
    const vectorX = ((target.position.x + target.size.dw/2) - (source.position.x + source.size.dw/2));
    const vectorY = ((target.position.y + target.size.dh/2) - (source.position.y + source.size.dh/2));
    const distance = Math.sqrt(((vectorX**2) + (vectorY**2)));
    if(distance === 0) {
        return; //incase target is at source center
    }
    const velocity = {x:(vectorX/distance)*2, y:(vectorY/distance)*2};
    const radius = ability.form.data_config.radius;
    const size = new Size(30,30);
    //const angle = Math.atan2(((target.position.y + target.size.dh/5) - source.position.y), ((target.position.x + target.size.dw/5) - source.position.x)); //dw/5 and dh/5 can be adjusted as needed
    const position = new Position(source.position.x+source.size.dw/2, source.position.y+source.size.dh/2);
    const sprite = new Sprite("Images/Abilities/simple_magic/spellbolt_test.png", size.dw, size.dh)
    dataSet.projectilesArray.push(new Projectile(ABILITY_ENTITY_TYPE.PROJECTILE, ability, source, position, velocity, sprite));
    //old velocity was {x: Math.cos(angle), y:Math.sin(angle)}
}

function castRadial(ability, source, dataSet) {
    //const radius = ability.form.data_config.radius * ability.form.data_config.base_radius;
    //const size = new Size(radius *2, radius *2);
    //const casterPosition = new Position(source.position.x, source.position.y)//trying to spawn position at middle of caster
    const sourceCenter = new Position(source.position.x + source.size.dw /2, source.position.y + source.size.dh /2);
    const radialPosition = new Position(sourceCenter.x, sourceCenter.y);//might need to redo above and current lines
    dataSet.radialArray.push(new Area(Area.radial, ability, source, radialPosition, ability.form.behavior));
    ability.resource.forEach((resource,index) => {
        source.stats[resource.type].current -= resource.amount;
    });
    //dataSet.projectilesArray.push(new Projectile(Projectile.playerProjectile, ability, radialPosition, size, {x:0, y:0}, new Sprite(ability.form.data_config.sprite, size.dw, size.dh)))
}


//need to resolve the issue that context is not specific enough, probably need it to be context.array?
//need to really decide if i like what im doing with the abstracted data usage,
//right now, ability.form.data_set.size.dw is a mouthful, might cause quite a few bugs if i type it out wrong, but it does allow one source of change,
//if i need to change something i really just have to go to ability_data, and change things there, so in that respect its really nice