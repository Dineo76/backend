// Simple in-memory "database"
const db={

    nextID: 3 ,
    recipes:[
        {
            id:1,
            title: 'Spaghetti Bolognese',
            ingridients: ['spaghetti', 'mince meat',
                'tomato', 'onion', 'garlic'],
                instructions: ['Boil pasta', 'Cookie, cook beef with onion and garlic Add sauce '],

        },

        {
            id:2,
            title: 'Grilled Cheese Sandwich',
            ingredients: ['bread', 'butter', 'cheese'],
            instructions: ['Butter bread, add cheese, grill till golden' ]
        }
    ]
   

}
// export module to be used by other classes
module.exports =db;