const databaseLoader = require('./databaseLoader');
const expressLoader = require('./expressLoader');

const appLoader = {
    databaseLoader,
    expressLoader,
}

module.exports = appLoader;