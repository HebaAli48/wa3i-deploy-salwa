const express = require("express");
const router = express.Router();

// Middleware to verify user authentication
const verifyToken = require("../utils/verifyToken");

// Middleware to check user role permissions
const { checkRole } = require("../utils/userRole");
const ROLES = require("../utils/roles/roles");

// Controller functions for handling researches
const {
  getAllResearches,
  getResearchById,
  getResearchByTargetGroup,
  createNewResearch,
  editResearchInfo,
  editResearchFile,
  editResearchImage,
  deleteResearchById,
} = require("../controllers/researchController");

const {
  validateResearch,
  validateEditResearch,
} = require("../utils/validation/researchValidation");
// Middleware for handling file uploads
const uploadMiddleware = require("../middlewares/researchMulter");

//  Get all researches  route
router.get("/", getAllResearches);

//  Get  research by id  route
router.get("/:id", verifyToken, getResearchById);

//  Get  research by target group  route
router.post("/target-group", getResearchByTargetGroup);

// POST create new research route
router.post(
  "/",
  verifyToken,
  checkRole([ROLES.EDITOR]),
  uploadMiddleware.upload,
  validateResearch,
  createNewResearch
);

// patch edit research route Info
router.patch(
  "/:id",
  verifyToken,
  checkRole([ROLES.EDITOR]),
  validateEditResearch,
  editResearchInfo
);

// patch edit research file route
router.patch("/:id/change-file", verifyToken, checkRole([ROLES.EDITOR]), editResearchFile);
// patch edit research image route
router.patch("/:id/change-image", verifyToken, checkRole([ROLES.EDITOR]), editResearchImage);

//  Delete  research by id  route
router.delete("/:id", verifyToken, checkRole([ROLES.EDITOR]), deleteResearchById);

module.exports = router;
