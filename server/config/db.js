 import mysql from "mysql";

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "vicky@123",
  database: "approval_system"
});

db.connect(err => {
  if (err) {
    console.log("❌ DB connection failed", err);
  } else {
    console.log("✅ MySQL Connected");
  }
});

export default db;