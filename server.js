//  creating a variable calling an express server/modules
 const express = require('express');
//  initializes the express
const app = express();
// we create and specifies the port
const port = 3000
const recipeRoutes= require('./routes/recipeRoutes')
app.use(express.json())
// its function waiting for a response.
// fetch method with a root path, ('/')-its a root path to test/proof server is working.
// on a browser it must write "Server Online"
app.get ("/",(req,res) => {
    res.send("server online")
})


// call and initialize route
app.use('/v1', recipeRoutes)
// Lets put our Server Online
app.listen(port,() => {
    console.log(`Server running on http://localhost:${port}`)
})