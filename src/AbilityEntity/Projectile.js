import { Position, Size, Sprite } from "../Utility.js";

export default class Projectile {
    static playerProjectile = "playerProjectile";
    static entityProjectile = "entityProjectile";
    constructor(type, ability, source, position, velocity) {
        //const abilityData = ability.form.data_config maybe? then wont have to list out long pathing
        this.type = type;
        this.ability = ability;
        this.source = source;
        this.position = position;
        this.radius = ability.form.data_config.radius;
        this.size = new Size(this.radius*2, this.radius*2);
        this.velocity = velocity;
        this.sprite = new Sprite(ability.form.data_config.sprite, this.size.dw, this.size.dh);
        this.speed = ability.form.data_config.speed;  
    }



    renderProjectile(renderer, camera) {
        renderer.drawImage(this.sprite.image, this.position.x - camera.x - this.radius, this.position.y - camera.y - this.radius, this.size.dw, this.size.dh);
    }



    updateProjectile(renderer, camera, deltaTime){
        this.renderProjectile(renderer, camera, deltaTime);
        this.position.x = this.position.x + this.velocity.x *this.speed * deltaTime;
        this.position.y = this.position.y + this.velocity.y *this.speed * deltaTime;
    }


    projectileBounds(projectile, mapWidth, mapHeight, projectileIndex, projectilesArray) {
    if(
        projectile.position.x > mapWidth ||
        projectile.position.x < mapWidth - mapWidth ||
        projectile.position.y > mapHeight ||
        projectile.position.y < mapHeight - mapHeight) {
            projectilesArray.splice(projectileIndex, 1);
        }
    }

    

}