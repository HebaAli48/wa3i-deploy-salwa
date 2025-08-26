const Role = require("../models/Role");
const AppError = require("../utils/AppError");

//_________________________________//get all roles //_______________________________//

const getAllRoles = async (req, res, next) => {
  const roles = await Role.find();
  res.status(200).send({ message: `roles are sucessfully retrieved`, roles });
};
//_________________________________//get Role by Id //_______________________________//

const getRoleById = async (req, res, next) => {
  // Extract the Role ID from the request parameters
  const { id } = req.params;

  // Fetch the Role by ID using Mongoose's findById method
  const Role = await Role.findById(id);

  // Check if the Role with the specified ID exists
  if (!Role) {
    // If not found, send a 404 Not Found response
    return next(new AppError(`Role ${id} is not found`, 404));
  }

  // If the Role is found, send a 200 OK response with the Role data
  res.status(200).send({
    message: `Role ${id} is successfully retrieved`,
    Role,
  });
};

// Export the functions to make it accessible to other parts of the application
module.exports = {
  getAllRoles,
  getRoleById,
};
