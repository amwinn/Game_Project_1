
export const GNARLED_STAFF_ICON = "./Images/Items/Weapons/Staves/generic_wooden_staff_icon.png";
export const GNARLED_STAFF_RENDER = {
    idle: {
        left: [
            "./Images/Items/Weapons/Staves/generic_wooden_staff_left_1.png"
        ],
        right: [
            "./Images/Items/Weapons/Staves/generic_wooden_staff_right.png"
        ]
    },
    walk: {
        left: [
            "./Images/Items/Weapons/Staves/generic_wooden_staff_left_1.png",
            "./Images/Items/Weapons/Staves/generic_wooden_staff_left_2.png",
            "./Images/Items/Weapons/Staves/generic_wooden_staff_left_1.png",
            "./Images/Items/Weapons/Staves/generic_wooden_staff_left_3.png"
        ],
        right: [
            "./Images/Items/Weapons/Staves/generic_wooden_staff_right.png",
            "./Images/Items/Weapons/Staves/generic_wooden_staff_right.png",
            "./Images/Items/Weapons/Staves/generic_wooden_staff_right.png",
            "./Images/Items/Weapons/Staves/generic_wooden_staff_right.png"
        ]
    }

}

// left and right walk are mimicking the structure of the player animation index,might be able to figure out something better such as left: left1:, left2:, left3: