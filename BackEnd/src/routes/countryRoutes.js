const express = require("express");
const router = express.Router();

// Middleware to verify user authentication
const verifyToken = require("../utils/verifyToken");

// Middleware to check user role permissions
const { checkRole } = require("../utils/userRole");
const ROLES = require("../utils/roles/roles");

// Controller functions for handling countries
const {
  getAllCountries,
  getCountryById,
  createNewCountry,
  deleteCountryById,
} = require("../controllers/countryController");
//  Get all countries  route
router.get("/", getAllCountries);

//  Get  country by id  route
router.get("/:id", getCountryById);

// POST create new event route
router.post("/", verifyToken, checkRole([ROLES.EDITOR]), createNewCountry);

//  Delete  country by id  route
router.delete("/:id", verifyToken, checkRole([ROLES.EDITOR]), deleteCountryById);

module.exports = router;
