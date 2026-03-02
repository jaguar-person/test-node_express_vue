const bodyParser = require("body-parser");
const cors = require("cors");
const router = require("../router");

const expressLoader = (app) => {
  // Middleware
  app.use(bodyParser.json());
  app.use(cors());

  // API route
  app.use("/api", router);

  // Use static folder on production
  if (process.env.NODE_ENV === "production") {
    app.use(express.static(__dirname + "/public"));
    app.get(/.*/, (req, res) => res.sendFile(__dirname + "/public/index.html"));
  }
};

module.exports = expressLoader;
