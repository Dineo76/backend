// create CRUD methods
const db = require('../models/recipeModel')
// GET ALL Recipes
function getALLRecipes(req,res){
    res.json(db.recipes)
}
// GET One recipe by ID
function getOneRecipes(req, res){
    // get id value as parameters
    const id= Number(req.params.id)
    const recipe =db.recipes
    .find(r=> r.id === id)
    // Exception if we can't find  item by ID
    if (!recipe) {
        return
        res.status(404).json({message: 'Recipe not found'})
    }
    res.json(recipe)
}
// POST for creating a new recipe
// body=data that goes to the database
function createRecipe(req, res) {
    const {title, ingridients, instructions}=req.body
    if (!title || !instructions ||!ingridients) {
        return res
        .status(400)
        .json({message: "all details are required"})
    }
    const newRecipe= {
        // incrementor to create new id for new recipes
        id: db.nextID++,
        title,
        ingridients,
        instructions
    };
    db.recipes.push(newRecipe);
    res.status(201).json(newRecipe)
}
module.exports ={
    getALLRecipes,
    getOneRecipes,
    createRecipe
}