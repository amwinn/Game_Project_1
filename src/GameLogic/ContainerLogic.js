export function processDoubleClick(entity, container, item) {
    switch(container.owner) {
        case entity :
            equip();
            break;
        case !entity :
            containerTransfer();
            break;
    }
    //check the container owner
    //if entity, then attempt to equip
    //if not entity, then attempt container to container transfer between container and entity.backpack via their respective invetnory array properties

}

function containerTransfer(item, oldContainer, newContainer) {

}

function equip(entity, container, item) {

}