const express =require('express')
    const router = express.Router()
    const{
        getALLRecipes,
        getOneRecipes,
        createRecipe} = require('../contollers/recipeController')

        router.get ("/",(req,res) => {
            res.send("Recipe API is online")
        })
    
router.get('/recipes', getALLRecipes);
router.get('/recipe/:id', getOneRecipes);
router.post('/new', createRecipe)

module.exports = router 