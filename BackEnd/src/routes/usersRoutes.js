const express = require("express");
const router = express.Router();

const verifyToken = require("../utils/verifyToken"); // logged in users, admins, or super admins

const { checkRole } = require("../utils/userRole");
const ROLES = require("../utils/roles/roles");

// Controller functions for handling users

const {
  getUserById,
  getAllPossiblesStatuses,
  register,
  // registerUserWithProfilePic,
  changeUserPic,
  login,
  editUserInfo,
  changePassword,
  userSendResetEmail,
  checkValidToken,
  resetUPasswordFromLink,
  userResetPassword,
  // admin
  getAllUsers,
  adminChangeRole,
  toggleUserStatusById,
  adminChangePassword,
} = require("../controllers/userController");
// validation middleware
const {
  validateReg,
  validateLogin,
  validateEditInfo,
  validateEditPassword,
} = require("../utils/validation/userValidation");
const { uploadToFolder } = require("../middlewares/uploadFileToSpecificFolder");
const { uploadSingleToFolder } = require("../middlewares/uploadSingle");

// getting all users
router.get(
  "/",
  verifyToken,
  checkRole([ROLES.ADMIN, ROLES.SuperAdmin]),
  getAllUsers
);

// getting user by id
router.get("/:id/user-info", verifyToken, getUserById);
//  Get all  roles statuses  route
router.get("/statuses", getAllPossiblesStatuses);
// creating a new user
// (register)
router.post("/", uploadSingleToFolder("profilePics"), validateReg, register);
// user can edit his profile pic
router.patch(
  "/:id/profile_pic",
  verifyToken,
  uploadSingleToFolder("profilePics", "id"),
  changeUserPic
);

// user can edit his profile Info
router.patch(
  "/:id",
  verifyToken,
  checkRole([
    ROLES.EDITOR,
    ROLES.MONITOR,
    ROLES.TRAINER,
    ROLES.TRAINEE,
    ROLES.USER,
  ]),
  validateEditInfo,
  editUserInfo
);

// login
router.post("/login", validateLogin, login);

//user can change his password from profile
router.patch(
  "/:id/change_password",
  verifyToken,
  validateEditPassword,
  changePassword
);
//forget password
router.post("/forget-password", userSendResetEmail);
//check reset email expiry data
router.post("/check-expiry", checkValidToken, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Token is valid",
    decoded: req.decoded,
  });
});
//reset password from link
router.post("/reset-password-link", resetUPasswordFromLink);
//user reset password
router.post("/reset-password", checkValidToken, userResetPassword);
//____________________________________________________________________________________
// ADMINs
//Admins change user role
router.patch(
  "/change_role/:id",
  verifyToken,
  checkRole([ROLES.EDITOR, ROLES.ADMIN, ROLES.SuperAdmin]),
  adminChangeRole
);
// Admins  toggle  user by id  route
router.get(
  "/change-status/:id",
  verifyToken,
  checkRole([ROLES.EDITOR, ROLES.ADMIN, ROLES.SuperAdmin]),
  toggleUserStatusById
);
// Admins  change  user password by id  route
router.patch(
  "/change_user_password/:id",
  verifyToken,
  checkRole([ROLES.EDITOR, ROLES.ADMIN, ROLES.SuperAdmin]),
  adminChangePassword
);
module.exports = router;
