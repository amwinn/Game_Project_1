
//just initial foundations, need to test around how this will actually look/manifest
export function requiredCheck(source, conditions) {
    if(!conditions) {return true;}
    return conditions.every((condition) => {
        switch (condition.type){
            case "mana":
                return source.stats.mana.current >= condition.amount;
        }
    });
//will need to cycle through all requirement types
//mana
//level
//item (armour, wep, etc.)
//ability_unlocked
//unaffected_buff
//unaffected_debuff
//off_cooldown


//return true/false?
}

export function resourceCheck(source, resources) {
    if(!resources) {return true;}
    return resources.every((resource) => {
        switch (resource.type) {
            case "mana":
                return (source.stats.mana.current >= resource.amount)
        }

    })

}


