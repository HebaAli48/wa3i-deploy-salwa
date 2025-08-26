const express = require("express");
const router = express.Router();

// Middleware to verify user authentication
const verifyToken = require("../utils/verifyToken");

// Middleware to check user role permissions
const { checkRole } = require("../utils/userRole");
const ROLES = require("../utils/roles/roles");

// Controller functions for handling countries
const {
  createNewSection,
  updateSection,
  createMultipleSections,
} = require("../controllers/sectionLayoutController");
const uploadImageOrFile = require("../middlewares/uploadImageOrFile");

// POST create new section route
router.post(
  "/",
  verifyToken,
  uploadImageOrFile,
  // checkRole([ROLES.EDITOR]),
  createNewSection
);
// patch edit  section route
router.post("/:id", verifyToken, checkRole([ROLES.EDITOR]), updateSection);
// POST create multiple section route
router.post(
  "/multiple-sections",
  verifyToken,
  checkRole([ROLES.EDITOR]),
  createMultipleSections
);

module.exports = router;
