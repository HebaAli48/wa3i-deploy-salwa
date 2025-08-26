const express = require("express");
const router = express.Router();

// Middleware to verify user authentication
const verifyToken = require("../utils/verifyToken");

// Middleware to check user role permissions
const { checkRole } = require("../utils/userRole");
const ROLES = require("../utils/roles/roles");

// Controller functions for handling important topics
const {
  getAllImportantTopics,
  getAllPossibleSCategories,
  getAllPossiblesStatuses,
  getImportantTopicById,
  getAllImportantTopicsByCategory,

  getAllImportantTopicsByCategoryTargetGroupAndImportantTopicGroup,
  getAllImportantTopicsByImportantTopicsGroup,
  createNewImportantTopic,
  editImportantTopicInfo,
  toggleImportantTopicStatusById,
} = require("../controllers/importantTopicController");

const {
  validateImportantTopic,
  validateEditImportantTopic,
} = require("../utils/validation/importantTopicValidation");
const handleImportantTopicUpload = require("../middlewares/importantTopicUpload");

//  Get all important topics  route
router.get(
  "/",
  verifyToken,
  checkRole([ROLES.ADMIN, ROLES.SuperAdmin]),
  getAllImportantTopics
);
//  Get all important topics categories route
router.get("/categories", getAllPossibleSCategories);
//  Get all important topics statuses route
router.get("/statuses", getAllPossiblesStatuses);

//  Get  important topic by id  route
router.get("/:id", getImportantTopicById);

// get important topic by category type route
router.post("/category", getAllImportantTopicsByCategory);

// get important topic by category type , target group and important topic grouproute
router.post(
  "/category-target-group-important-topic-group",
  verifyToken,
  getAllImportantTopicsByCategoryTargetGroupAndImportantTopicGroup
);
// get important topic by important topic  group route
router.post(
  "/important-topic-group",
  verifyToken,
  getAllImportantTopicsByImportantTopicsGroup
);

// POST create new important topic route
// router.post(
//   "/",
//   verifyToken,
//   checkRole([ROLES.EDITOR]),
//   validateImportantTopic,
//   createNewImportantTopic
// );
router.post(
  "/",
  verifyToken,
  checkRole([ROLES.EDITOR, ROLES.ADMIN, ROLES.SuperAdmin]),
  handleImportantTopicUpload,
  // validateImportantTopic,
  createNewImportantTopic
);

// patch edit important topic route
router.patch(
  "/:id",
  verifyToken,
  checkRole([ROLES.EDITOR, ROLES.ADMIN, ROLES.SuperAdmin]),
  handleImportantTopicUpload,
  validateEditImportantTopic,
  editImportantTopicInfo
);

//  toggle  important topic by id  route

router.get(
  "/change-status/:id",
  verifyToken,
  checkRole([ROLES.EDITOR, ROLES.ADMIN, ROLES.SuperAdmin]),
  toggleImportantTopicStatusById
);

module.exports = router;
