const express = require("express");
const router = express.Router();

// Middleware to verify user authentication
const verifyToken = require("../utils/verifyToken");

// Middleware to check user role permissions
const { checkRole } = require("../utils/userRole");
const ROLES = require("../utils/roles/roles");

// Controller functions for handling countries
const { getAllRoles, getRoleById } = require("../controllers/roleController");
//  Get all countries  route
router.get("/", getAllRoles);

//  Get  country by id  route
router.get("/:id", getRoleById);

module.exports = router;
