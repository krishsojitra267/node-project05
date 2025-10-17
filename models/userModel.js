const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  movieImg: String, // store uploaded image path
});

const UserModel = mongoose.model("User", userSchema);
module.exports = { UserModel };
