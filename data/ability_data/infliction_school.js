
export const strike = {
    id: "strike",
    display_id: "Strike",
    damage_type: {
        category: "physical",
        type: "infliction"
    },
    cooldown: 3,
    resource: [
        {type: "stamina", amount: 10}
    ],
    required: [
        {type: "stamina", amount: 10}
    ],
    form: {
        type: "conal",
        behavior: "static",
        data_config: {
            sprite: [],
            radius: 5
        },
    },
    effect: [
        {type: "damage", sub_type: "health", amount: 10}
    ]

}





