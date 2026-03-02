const express = require("express");
const appLoader = require('./loader');

const app = express();
const PORT = process.env.PORT || 5000;

// Loaders
appLoader.databaseLoader();
appLoader.expressLoader(app);


app.listen(PORT, console.log(`Server Started On Port ${PORT}!`));