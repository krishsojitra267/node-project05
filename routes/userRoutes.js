const express = require("express");
const router = express.Router();
const { UserModel } = require("../models/userModel");
const { upload } = require("../middlewares/upload");

// Home - Show all users
router.get("/", async (req, res) => {
  try {
    let userData = await UserModel.find({});
    res.render("home", { userData });
  } catch (error) {
    console.log(error);
    res.render("home", { userData: [] });
  }
});

// Add User with Image
router.post("/add", upload, async (req, res) => {
  try {
    let data = req.body;
    if (req.file) {
      data.movieImg = req.file.path; // save uploaded file path
    }
    await UserModel.create(data);
    console.log("User added successfully", data);
  } catch (error) {
    console.log(error);
  }
  res.redirect("/");
});

// Delete User
router.get("/delete/:id", async (req, res) => {
  try {
    await UserModel.findByIdAndDelete(req.params.id);
    res.redirect("/");
  } catch (error) {
    console.log(error);
    res.redirect("/");
  }
});

// Edit User Page
router.get("/edit/:id", async (req, res) => {
  try {
    const user = await UserModel.findById(req.params.id);
    res.render("update", { user });
  } catch (error) {
    console.log(error);
    res.redirect("/");
  }
});

// Update User with Image
router.post("/update", upload, async (req, res) => {
  try {
    let updateData = req.body;
    if (req.file) updateData.movieImg = req.file.path;
    await UserModel.findByIdAndUpdate(req.body.id, updateData);
    res.redirect("/");
  } catch (error) {
    console.log(error);
    res.redirect("/");
  }
});

module.exports = router;
