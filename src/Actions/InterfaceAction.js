import { toggleVisibility } from "../UserInterface/UserInterface.js";

export default class InterfaceAction {

    static backPackToggle = "backPackToggle";
    constructor(action) {
        this.action = action;
    }

    process(character) {
        if(this.action === InterfaceAction.backPackToggle) {
            toggleVisibility(character.backpack.uiObject);
        }
    }

}