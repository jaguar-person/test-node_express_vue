const mongoose = require("mongoose");
const db = require("../config/keys").MongoURI;

const databaseLoader = () => {
  mongoose
    .connect(db)
    .then(() => console.log("Successfully Connected To MongoDB..."))
    .catch((err) => console.log(err));
};

module.exports = databaseLoader;