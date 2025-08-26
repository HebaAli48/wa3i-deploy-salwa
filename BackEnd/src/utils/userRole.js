// Importing custom error handler for better error management
const AppError = require("../utils/AppError");
const Role = require("../models/Role");

const checkRole = (allowedRoles) => {
  return async (req, res, next) => {
    const userRoleId = req?.user?.roleId; // Assuming req.user is populated with the authenticated user's data
    // Check if user is authenticated
    if (!userRoleId) {
      return next(
        new AppError(
          "Unauthorized: You are not authenticated to access this resource. Please log in.",
          401
        )
      );
    }
    try {
      // Fetch the user's role from the database
      const userRole = await Role.findById(userRoleId);
      // console.log("userRole", userRole);
      // Check if the user's role matches any of the allowed roles

      if (!userRole || !allowedRoles.includes(userRole.type)) {
        return next(
          new AppError("You do not have permission to perform this action", 403)
        );
      }

      // If user role matches, proceed to the next middleware/controller
      next();
    } catch (err) {
      // Handle any database errors or other exceptions
      console.error("Error in role middleware:", err);
      return next(new AppError("Internal Server Error", 500));
    }
  };
};

// Exporting the middleware functions for use in other parts of the application
module.exports = {
  checkRole
};
