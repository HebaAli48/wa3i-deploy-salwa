const express = require("express");
const router = express.Router();

// Middleware to verify user authentication
const verifyToken = require("../utils/verifyToken");

// Middleware to check user role permissions
const { checkRole } = require("../utils/userRole");
const ROLES = require("../utils/roles/roles");

// Controller functions for handling awareness tools
const {
  getAllAwarenessTools,
  getAwarenessToolById,
  getAwarenessToolByTargetGroup,
  createNewAwarenessTool,
  editAwarenessToolInfo,
  editAwarenessToolFile,
  editAwarenessToolImage,
  deleteAwarenessToolById,
} = require("../controllers/awarenessToolController");

const {
  validateAwarenessTool,
  validateEditAwarenessTool,
} = require("../utils/validation/awarenessToolValidation");
// Middleware for handling file uploads
const uploadMiddleware = require("../middlewares/awarenessToolMulter");

//  Get all Awareness Tools  route
router.get("/", getAllAwarenessTools);

//  Get  Awareness Tool by id  route
router.get("/:id", verifyToken, getAwarenessToolById);

//  Get  Awareness Tool by target group  route
router.post("/target-group", getAwarenessToolByTargetGroup);

// POST create new Awareness Tool route
router.post(
  "/",
  verifyToken,
  checkRole([ROLES.EDITOR]),
  uploadMiddleware.upload,
  validateAwarenessTool,
  createNewAwarenessTool
);

// patch edit Awareness Tool route Info
router.patch(
  "/:id",
  verifyToken,
  checkRole([ROLES.EDITOR]),
  validateEditAwarenessTool,
  editAwarenessToolInfo
);

// patch edit Awareness Tool file route
router.patch("/:id/change-file", verifyToken, checkRole([ROLES.EDITOR]), editAwarenessToolFile);
// patch edit Awareness Tool image route
router.patch(
  "/:id/change-image",
  verifyToken,
  checkRole([ROLES.EDITOR]),
  editAwarenessToolImage
);

//  Delete  Awareness Tool by id  route
router.delete("/:id", verifyToken, checkRole([ROLES.EDITOR]), deleteAwarenessToolById);

module.exports = router;
