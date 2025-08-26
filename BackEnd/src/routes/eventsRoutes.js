const express = require("express");
const router = express.Router();

// Middleware to verify user authentication
const verifyToken = require("../utils/verifyToken");

// Middleware to check user role permissions
const { checkRole } = require("../utils/userRole");
const ROLES = require("../utils/roles/roles");

// Controller functions for handling events
const {
  getAllEvents,
  getAllPaginatedFilteredEvents,
  getAllEventPossibleCategories,
  getAllPossiblesStatuses,
  getAllEventsAccordingToStatus,
  getAllEventsDatesInEachTargetGroup,
  getEventById,
  getEventsByCategoryType,
  getLatestEvents,
  createNewEvent,
  editEventInfo,
  deleteEventById,
  AddToEventImages,
  deleteFromEventImages,
  eventRegister,
  checkUserEventRegister,
  getAllRegisterUsersInCertainEvent,
} = require("../controllers/eventController");

// Middleware for handling file uploads
// const { uploadaddToEventImages } = require("../middlewares/addToEventImages");
// Middleware for handling information of event validation

const {
  validateEvent,
  validateEventEdit,
} = require("../utils/validation/eventValidation");
const { uploadToFolder } = require("../middlewares/uploadFileToSpecificFolder");

// GET all events route to all users even the un registered one
router.get("/", getAllEvents);

// GET all events route to all users even the un registered one
router.get("/filtered-events", getAllPaginatedFilteredEvents);
//  Get all event categories route
router.get("/categories", getAllEventPossibleCategories);
//  Get all events statuses route
router.get("/statuses", getAllPossiblesStatuses);

// GET all events route to all user registered in
router.post(
  "/:id/registered-users",
  verifyToken,
  getAllRegisterUsersInCertainEvent
);

// GET all events route to all users even the un registered one
router.post("/status", getAllEventsAccordingToStatus);
// GET all events route to all users even the un registered one
router.get("/target-groups", getAllEventsDatesInEachTargetGroup);

// GET event by ID route
router.get("/:id", verifyToken, getEventById);

// get event by category type route
router.post("/category", getEventsByCategoryType);

// get latest 4 event by  route
router.post("/latest", verifyToken, getLatestEvents);

// POST create new event route
// router.post(
//   "/",
//   verifyToken,
//   checkRole([ROLES.EDITOR, ROLES.ADMIN,ROLES.SuperAdmin]),
//   uploadToFolder("events", "category", 7),
//   validateEvent,
//   createNewEvent
// );
// POST create new event route
router.post(
  "/",
  verifyToken,
  checkRole([ROLES.EDITOR, ROLES.ADMIN, ROLES.SuperAdmin]),

  uploadToFolder("events", "category", 10),
  validateEvent,
  createNewEvent
);

//edit event
//1) edit certain event Info
router.patch(
  "/:id",
  verifyToken,
  checkRole([ROLES.EDITOR, ROLES.ADMIN, ROLES.SuperAdmin]),
  validateEventEdit,
  editEventInfo
);

//2) edit event images route
//    - Add images to certain event
router.patch(
  "/:id/add-image",
  verifyToken,
  checkRole([ROLES.EDITOR, ROLES.ADMIN, ROLES.SuperAdmin]),
  // uploadaddToEventImages,
  AddToEventImages
);

//    - delete images from certain event
router.delete(
  "/:id/delete-image",
  verifyToken,
  checkRole([ROLES.EDITOR, ROLES.ADMIN, ROLES.SuperAdmin]),
  deleteFromEventImages
);

// DELETE event route
router.delete(
  "/:id",
  verifyToken,
  checkRole([ROLES.EDITOR, ROLES.ADMIN, ROLES.SuperAdmin]),
  deleteEventById
);

//user can register in a specific event
router.patch("/:id/register", verifyToken, eventRegister);

//check user was registered in the event
router.get("/:id/check-register", verifyToken, checkUserEventRegister);

module.exports = router;
