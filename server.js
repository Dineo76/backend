const expres = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.user(cors());
app.use(express.json());
app.use('/recipes',require('./routes/recipeRoutes'));

app.listen(process.env.PORT);