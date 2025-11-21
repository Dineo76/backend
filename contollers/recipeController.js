async function createRecipe(req,res) {
    const {title, ingredients, instructions} =req.body;
    if (title) {
        return res.status(400).json({message:'Missing title'});
        const recipe = await Model.createRecipe({title, ingredients, instructions});
        res.status(201).json(recipe);
    }
    
}

