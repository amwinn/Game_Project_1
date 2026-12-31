export function modifyStat(stat, amount) { 

}

export function manageVitalStats(entity) {
    //check each stat, if stat.current > stat.max, stat.current = stat.max
    //check if health = 0, if so state = dead or delete - something akin
}

function returnMaxStat(entity, stat) {
    const baselineMax = entity.configReference[stat].max;
    const max = 0;
    //iterate through modifiers
    //if active:
    //check for effect.type stat_max (literally stat_max, or whatever effect type is called, not stat parameter)
    //for such type:
    // max += modifer.effect.amount or something akin
    //at end of function, return (baselineMax + max);
}



// when calculating max-hp, use player.stats.health.max for runtime, and then when using the baseline default for calculating, use player.configReference.stats.health.max, since it is immutable