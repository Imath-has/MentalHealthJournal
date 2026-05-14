const express = require("express");
const router = express.Router();
const {
  createUser,
  getUser,
  getAllUsers,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

// GET all users / POST create user
router.route("/").get(getAllUsers).post(createUser);

// GET / PUT / DELETE specific user
router.route("/:id").get(getUser).put(updateUser).delete(deleteUser);

module.exports = router;
