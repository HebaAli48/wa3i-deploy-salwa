const Governorate = require("../models/Governorate");
const AppError = require("../utils/AppError");

//_________________________________//get all governorates //_______________________________//

const getAllGovernorates = async (req, res, next) => {
  const governorates = await Governorate.find();
  res
    .status(200)
    .send({ message: `governorates are sucessfully retrieved`, governorates });
};
//_________________________________//get Governorate by Id //_______________________________//

const getGovernorateById = async (req, res, next) => {
  // Extract the Governorate ID from the request parameters
  const { id } = req.params;

  // Fetch the Governorate by ID using Mongoose's findById method
  const Governorate = await Governorate.findById(id);

  // Check if the Governorate with the specified ID exists
  if (!Governorate) {
    // If not found, send a 404 Not Found response
    return next(new AppError(`Governorate ${id} is not found`, 404));
  }

  // If the Governorate is found, send a 200 OK response with the Governorate data
  res.status(200).send({
    message: `Governorate ${id} is successfully retrieved`,
    Governorate,
  });
};

//_________________________________//create new Governorate //_______________________________//

const createNewGovernorate = async (req, res, next) => {
  // Extract necessary Governorate information from the request body
  const { name } = req.body;
  // console.log(req.body);

  // Get the current timestamp for created_at field
  const created_at = Date.now();

  // Create a new Governorate
  let createdGovernorate = await Governorate.create({
    name,
    created_at,
  });
  // console.log(createdGovernorate);

  // Send a success response indicating Governorate creation
  res.status(201).send({
    message: `Governorate created successfully!`,
    createdGovernorate,
  });
};

//_________________________________//delete Governorate by Id //_______________________________//

const deleteGovernorateById = async (req, res, next) => {
  // Extract the Governorate ID from the request parameters
  const { id } = req.params;

  // Fetch and delete the Governorate by ID using Mongoose's findByIdAndDelete method
  const deletedGovernorate = await Governorate.findByIdAndDelete(id);

  // Check if the Governorate with the specified ID exists
  if (!deletedGovernorate) {
    // If not found, send a 404 Not Found response
    return next(new AppError(`Governorate  ${id}  is not found`, 404));
  }

  // If the Governorate is successfully deleted, send a 200 OK response with the deleted Governorate data
  res.status(200).send({
    message: "Governorate Is Deleted Successfully",
    deletedGovernorate,
  });
};

// Export the functions to make it accessible to other parts of the application
module.exports = {
  getAllGovernorates,
  getGovernorateById,
  createNewGovernorate,
  deleteGovernorateById,
};
