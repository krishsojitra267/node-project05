const express = require("express");
const { dbconnect } = require("./config/db");
const path = require("path");
const userRoutes = require("./routes/userRoutes");

const PORT = 9090;
const app = express();

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

app.use("/", userRoutes);

app.listen(PORT, (err) => {
  if (err) {
    console.log("Server is not running");
    return;
  }
  dbconnect();
  console.log("Server is running on PORT", PORT);
});
