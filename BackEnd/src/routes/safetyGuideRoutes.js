const express = require("express");
const router = express.Router();

// Middleware to verify user authentication
const verifyToken = require("../utils/verifyToken");

// Middleware to check user role permissions
const { checkRole } = require("../utils/userRole");
const ROLES = require("../utils/roles/roles");

// Controller functions for handling safety guide groups
const {
  getAllSafetyGuides,
  getSafetyGuideById,
  getSafetyGuideByType,
  createNewSafetyGuide,
  editSafetyGuideInfo,
  editSafetyGuideLogo,
  deleteSafetyGuideById,
} = require("../controllers/safetyGuideController");

const {
  validateSafetyGuide,
  validateEditSafetyGuide,
} = require("../utils/validation/safetyGuideValidation");
// Middleware for handling file uploads
const { upload } = require("../middlewares/safetyGuideMulter");

//  Get all safety guide groups  route
router.get("/", getAllSafetyGuides);

//  Get  safety guide group by id  route
router.get("/:id", verifyToken, getSafetyGuideById);

//  Get  safety guide group by id  route
router.post("/type", verifyToken, getSafetyGuideByType);

// POST create new safety guide group route
router.post(
  "/",
  verifyToken,
  checkRole([ROLES.EDITOR]),
  upload,
  validateSafetyGuide,
  createNewSafetyGuide
);

// patch edit safety guide group info route
router.patch(
  "/:id",
  verifyToken,
  checkRole([ROLES.EDITOR]),
  validateEditSafetyGuide,
  editSafetyGuideInfo
);
// patch edit safety guide group logo route
router.patch(
  "/:id/logo",
  verifyToken,
  checkRole([ROLES.EDITOR]),
  upload,
  editSafetyGuideLogo
);
//  Delete  safety guide group by id  route
router.delete("/:id", verifyToken, checkRole([ROLES.EDITOR]), deleteSafetyGuideById);

module.exports = router;
