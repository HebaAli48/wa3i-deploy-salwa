const express = require("express");
const router = express.Router();

// Middleware to verify user authentication
const verifyToken = require("../utils/verifyToken");

// Middleware to check user role permissions
const { checkRole } = require("../utils/userRole");
const ROLES = require("../utils/roles/roles");

// Controller functions for handling important topic groups
const {
  getAllCategories,
  getAllImportantTopicGroups,
  getImportantTopicGroupById,
  getImportantTopicGroupByCategory,
  getAllImportantTopicGroupByCategoryAndTargetGroup,
  createNewImportantTopicGroup,
  editImportantTopicGroupInfo,
  editImportantTopicGroupLogo,
  deleteImportantTopicGroupById,
} = require("../controllers/importantTopicGroupController");

const {
  validateImportantTopic,
  validateEditImportantTopicInfo,
} = require("../utils/validation/importantTopicGroupValidation");
// Middleware for handling file uploads
const { upload } = require("../middlewares/importantTopicGroupMulter");

//  Get all important topic groups  route
router.get("/categories", getAllCategories);
//  Get all important topic groups  route
router.get("/", getAllImportantTopicGroups);

//  Get  important topic group by id  route
router.get("/:id", verifyToken, getImportantTopicGroupById);

//  Get  important topic group by id  route
router.post("/category", verifyToken, getImportantTopicGroupByCategory);
// get important topic by category type and target group route
router.post(
  "/category-target-group",
  verifyToken,
  getAllImportantTopicGroupByCategoryAndTargetGroup
);
// POST create new important topic group route
router.post(
  "/",
  verifyToken,
  checkRole([ROLES.EDITOR]),
  upload,
  validateImportantTopic,
  createNewImportantTopicGroup
);

// patch edit important topic group info route
router.patch(
  "/:id",
  verifyToken,
  checkRole([ROLES.EDITOR]),
  validateEditImportantTopicInfo,
  editImportantTopicGroupInfo
);
// patch edit important topic group logo route
router.patch(
  "/:id/logo",
  verifyToken,
  checkRole([ROLES.EDITOR]),
  upload,

  editImportantTopicGroupLogo
);
//  Delete  important topic group by id  route
router.delete(
  "/:id",
  verifyToken,
  checkRole([ROLES.EDITOR]),
  deleteImportantTopicGroupById
);

module.exports = router;
