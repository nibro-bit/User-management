const express = require("express");
const { engine } = require("express-handlebars");
const bodyParser = require("body-parser");
const mysql = require("mysql");
const routes = require("./server/routes/user");

require("dotenv").config();

const app = express();
const port = process.env.PORT || 2000;

// Parsing middleware
app.use(express.urlencoded({ extended: false }));
app.use(bodyParser.json());

// Static files
app.use(express.static("public"));

// Templating Engine

// app.engine("hbs", exphbs({ extname: ".hbs" }));
// app.set("view engine'", "hbs");
app.engine(
  "hbs",
  engine({
    extname: "hbs",
    helpers: {
      inc: (v) => v + 1,
    },
  })
);
app.set("view engine", "hbs");
app.set("views", "./views");

// Connection pool
require("dotenv").config();

const pool = mysql.createPool({
  connectionLimit: 100,
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
});

// Connect to DB (test connection)
pool.getConnection((err, connection) => {
  if (err) throw err; //not connected !
  console.log("connected ad ID" + connection.threadId);
});

app.use("/", routes);

// Start server
app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
