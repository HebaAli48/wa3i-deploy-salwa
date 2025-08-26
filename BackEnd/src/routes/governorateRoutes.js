const express = require("express");
const router = express.Router();

// Middleware to verify user authentication
const verifyToken = require("../utils/verifyToken");

// Middleware to check user role permissions
const { checkRole } = require("../utils/userRole");
const ROLES = require("../utils/roles/roles");

// Controller functions for handling governorates
const {
  getAllGovernorates,
  getGovernorateById,
  createNewGovernorate,
  deleteGovernorateById,
} = require("../controllers/governorateController");
//  Get all governorates  route
router.get("/", getAllGovernorates);

//  Get  governorate by id  route
router.get("/:id", getGovernorateById);

// POST create new event route
router.post("/", verifyToken, checkRole([ROLES.EDITOR]), createNewGovernorate);

//  Delete  governorate by id  route
router.delete("/:id", verifyToken, checkRole([ROLES.EDITOR]), deleteGovernorateById);

module.exports = router;
