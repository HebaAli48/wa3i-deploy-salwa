const express = require("express");
const router = express.Router();

// Middleware to verify user authentication
const verifyToken = require("../utils/verifyToken");

// Middleware to check user role permissions
const { checkRole } = require("../utils/userRole");
const ROLES = require("../utils/roles/roles");


// Controller functions for handling target groups
const {
  getAllTargetGroups,
  getTargetGroupById,
  getLatestTwoEvents,
  createNewTargetGroup,
  editTargetGroupInfo,
  deleteTargetGroupById,
} = require("../controllers/targetGroupController");
//  Get all target groups  route
router.get("/", getAllTargetGroups);

//  Get  target group by id  route
router.get("/:id", getTargetGroupById);

//  Get  latest two event in the target group by
router.post("/latest", getLatestTwoEvents);

// POST create new event route
router.post("/", verifyToken, checkRole([ROLES.EDITOR]), createNewTargetGroup);
// patch edit  event route
router.patch("/:id", verifyToken, checkRole([ROLES.EDITOR]), editTargetGroupInfo);

//  Delete  target group by id  route
router.delete("/:id", verifyToken, checkRole([ROLES.EDITOR]), deleteTargetGroupById);

module.exports = router;
