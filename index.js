require('dotenv').config();
const express = require('express');
const routes  = require('./routes');
const app = express();

app.use(express.json()); // .use() is used to register the middleware, it runs before the route handler

routes.allRoutes(app);

app.listen(process.env.PORT, ()=>{
    console.log(`Server running on port ${process.env.PORT}`);
})
