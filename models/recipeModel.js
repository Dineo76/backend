async function getAllRecipes() {
    return (await pool.query('SELECT * FROM recipes ORDER BY id')).rows;
    
}

async function createRecipe({title, ingredients, instructions}){
    return(
        await pool.query(
            'INSERT INTO recipes (title, ingredients, instructions) VALUES($1,$2,$3)RETURNING *',
            [title, ingredients, instructions]
        )
    ).rows[0]
} {
    
}

async function updateRecipe(id,data) {
    return(
        await pool.query(
            'UPDATE recipes SET title=$1, ingredients=$2, instructions=$3 WHERE id=$4 RETURNING *',
            [data.title, data.ingredients, data.instructions, id]

        )
    ).rows[0]
    
}
async function deleteRecipe(id) {
    return(
        await pool.query('DELETE FROM recipes WHERE id=$1 RETURNING *'[id])
    ).rows[0]
}