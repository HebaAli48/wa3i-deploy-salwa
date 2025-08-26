const express = require("express");
const router = express.Router();

// Middleware to verify user authentication
const verifyToken = require("../utils/verifyToken");

// Middleware to check user role permissions
const { checkRole } = require("../utils/userRole");
const ROLES = require("../utils/roles/roles");

// Controller functions for handling guidelines
const {
  getAllGuidelines,
  getGuidelinesById,
  getGuidelineTargetGroup,
  createGuideline,
  editGuidelineInfo,
  editGuidelineFile,
  editGuidelineImage,
  deleteGuidelineById,
} = require("../controllers/guidelineController");

const {
  validateGuideline,
  validateEditGuideline,
} = require("../utils/validation/guidelinesValidation");
// Middleware for handling file uploads
const uploadMiddleware = require("../middlewares/guidelineMulter");

//  Get all guidelines  route
router.get("/", getAllGuidelines);

//  Get  guideline by id  route
router.get("/:id", verifyToken, getGuidelinesById);

//  Get  guideline by target group  route
router.post("/target-group", getGuidelineTargetGroup);

// POST create new guideline route
router.post(
  "/",
  verifyToken,
  checkRole([ROLES.EDITOR]),
  uploadMiddleware.upload,
  validateGuideline,
  createGuideline
);

// patch edit guideline route Info
router.patch(
  "/:id",
  verifyToken,
  checkRole([ROLES.EDITOR]),
  validateEditGuideline,
  editGuidelineInfo
);

// patch edit guideline file route
router.patch("/:id/change-file", verifyToken, checkRole([ROLES.EDITOR]), editGuidelineFile);
// patch edit guideline image route
router.patch("/:id/change-image", verifyToken, checkRole([ROLES.EDITOR]), editGuidelineImage);

//  Delete  guideline by id  route
router.delete("/:id", verifyToken, checkRole([ROLES.EDITOR]), deleteGuidelineById);

module.exports = router;
