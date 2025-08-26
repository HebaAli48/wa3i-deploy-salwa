const express = require("express");
const router = express.Router();

// Middleware to verify user authentication
const verifyToken = require("../utils/verifyToken");

// Middleware to check user role permissions
const { checkRole } = require("../utils/userRole");
const ROLES = require("../utils/roles/roles");

// Controller functions for handling target groups
const {
  getAllmessages,
  getMessageById,
  createNewMessage,
  toggleMessageStatusById,
} = require("../controllers/messageController");
// validation middleware

const { validateMessage } = require("../utils/validation/messageValidation");
//  Get all target groups  route
router.get(
  "/",
  verifyToken,
  checkRole([ROLES.ADMIN, ROLES.SuperAdmin]),
  getAllmessages
);

//  Get  target group by id  route
router.get(
  "/:id",
  verifyToken,
  checkRole([ROLES.ADMIN, ROLES.SuperAdmin]),
  getMessageById
);

// POST create new event route
router.post("/", validateMessage, createNewMessage);

//  toggle Message Status B yId    route
router.get(
  "/change-status/:id",
  verifyToken,
  checkRole([ROLES.ADMIN, ROLES.SuperAdmin]),
  toggleMessageStatusById
);

module.exports = router;
