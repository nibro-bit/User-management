const mysql = require("mysql");
const { connect } = require("../routes/user");
// const { connect } = require("../routes/user");
// const { act } = require("react");
require("dotenv").config();

// Connection pool
const pool = mysql.createPool({
  connectionLimit: 100,
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
});

// View users
exports.view = (req, res) => {
  pool.getConnection((err, connection) => {
    if (err) throw err; // not connected
    console.log("Connected as Id " + connection.threadId);
    // user the connection
    connection.query(
      'SELECT * FROM user WHERE status = "active" ',
      (err, rows) => {
        // when done with the connection ,release it
        connection.release();
        if (!err) {
          res.render("home", { rows });
        } else {
          console.log(err);
        }
        console.log("The data from user table: \n", rows);
      }
    );
  });
};
//find User by search
exports.find = (req, res) => {
  pool.getConnection((err, connection) => {
    if (err) throw err; // not connected
    console.log("Connected as Id " + connection.threadId);

    let searchTerm = req.body.search;

    // user the connection
    connection.query(
      "SELECT * FROM user WHERE first_name LIKE ?OR last_name LIKE?",
      ["%" + searchTerm + "%", "%" + searchTerm + "%"],
      (err, rows) => {
        // when done with the connection ,release it
        connection.release();
        if (!err) {
          res.render("home", { rows });
        } else {
          console.log(err);
        }
        console.log("The data from user table: \n", rows);
      }
    );
  });
};

// Form
exports.form = (req, res) => {
  res.render("add-user");
};

// Add new use
exports.create = (req, res) => {
  const { first_name, last_name, email, phone, comments } = req.body;

  pool.getConnection((err, connection) => {
    if (err) throw err;

    connection.query(
      "INSERT INTO user (first_name, last_name, email, phone, comments) VALUES (?, ?, ?, ?, ?)",
      [first_name, last_name, email, phone, comments],
      (err, result) => {
        connection.release();

        if (!err) {
          res.render("add-user", {
            alert: "User added successfully.",
          });
        } else {
          console.log(err);
        }
      }
    );
  });
};

// Edit  User
exports.edit = (req, res) => {
  pool.getConnection((err, connection) => {
    if (err) throw err; // not connected
    console.log("Connected as Id " + connection.threadId);
    // user the connection
    connection.query(
      "SELECT * FROM user WHERE id = ?",
      [req.params.id],
      (err, rows) => {
        // when done with the connection ,release it
        connection.release();
        if (!err) {
          res.render("edit-user", { rows });
        } else {
          console.log(err);
        }
        console.log("The data from user table: \n", rows);
      }
    );
  });
};

// Update User
exports.update = (req, res) => {
  const { first_name, last_name, email, phone, comments } = req.body;
  pool.getConnection((err, connection) => {
    if (err) throw err; //not connected
    console.log("Connected as ID" + connection.threadId);
    // user connection
    connection.query(
      "UPDATE user SET first_name = ?, last_name = ?, email = ?, phone = ?, comments = ? WHERE id = ?",
      [first_name, last_name, email, phone, comments, req.params.id],
      (err, rows) => {
        // when done with the connection release it
        connection.release();
        if (!err) {
          pool.getConnection((err, connection) => {
            if (err) throw err; // not connected
            console.log("Connected as Id " + connection.threadId);
            // user the connection
            connection.query(
              "SELECT * FROM user WHERE id = ?",
              [req.params.id],
              (err, rows) => {
                // when done with the connection ,release it
                connection.release();
                if (!err) {
                  res.render("edit-user", {
                    rows,
                    alert: `${first_name}has been updated.`,
                  });
                } else {
                  console.log(err);
                }
                console.log("The data from user table: \n", rows);
              }
            );
          });
        } else {
          console.log(err);
        }
        console.log("The data from user table:\n", rows);
      }
    );
  });
};

// Delete user
exports.delete = (req, res) => {
  const userId = req.params.id;

  pool.getConnection((err, connection) => {
    if (err) throw err; // not connected

    connection.query(
      "DELETE FROM user WHERE id = ?",
      [userId],
      (err, result) => {
        connection.release();

        if (!err) {
          res.redirect("/?alert=User+deleted+successfully");
        } else {
          console.error(err);
          res.status(500).send("Failed to delete user.");
        }
      }
    );
  });
};

// Viewall
exports.viewall = (req, res) => {
  pool.getConnection((err, connection) => {
    if (err) throw err; // not connected
    console.log("Connected as Id " + connection.threadId);
    // user the connection
    connection.query(
      "SELECT * FROM user WHERE  id = ?",
      [req.params.id],
      (err, rows) => {
        // when done with the connection ,release it
        connection.release();
        if (!err) {
          res.render("view-user", { rows });
        } else {
          console.log(err);
        }
        console.log("The data from user table: \n", rows);
      }
    );
  });
};
