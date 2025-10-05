const mysql = require("mysql2");

const connection = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "readiness_db",
});

connection.connect((err) => {
  if (err) {
    console.log("DB connection failed", err);
  } else {
    console.log("connected to MySql");
  }
});
module.exports=connection;