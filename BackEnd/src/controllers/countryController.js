const Country = require("../models/Country");
const AppError = require("../utils/AppError");

//_________________________________//get all countries //_______________________________//

const getAllCountries = async (req, res, next) => {
  const countries = await Country.find();
  res
    .status(200)
    .send({ message: `Countries are sucessfully retrieved`, Countrys });
};
//_________________________________//get Country by Id //_______________________________//

const getCountryById = async (req, res, next) => {
  // Extract the Country ID from the request parameters
  const { id } = req.params;

  // Fetch the Country by ID using Mongoose's findById method
  const country = await Country.findById(id);

  // Check if the Country with the specified ID exists
  if (!country) {
    // If not found, send a 404 Not Found response
    return next(new AppError(`Country ${id} is not found`, 404));
  }

  // If the Country is found, send a 200 OK response with the Country data
  res.status(200).send({
    message: `Country ${id} is successfully retrieved`,
    country,
  });
};

//_________________________________//create new Country //_______________________________//

const createNewCountry = async (req, res, next) => {
  // Extract necessary Country information from the request body
  const { name } = req.body;
  // console.log(req.body);

  // Get the current timestamp for created_at field
  const created_at = Date.now();

  // Create a new Country
  let createdCountry = await Country.create({
    name,
    created_at,
  });
  // console.log(createdCountry);

  // Send a success response indicating Country creation
  res.status(201).send({
    message: `Country created successfully!`,
    createdCountry,
  });
};

//_________________________________//delete Country by Id //_______________________________//

const deleteCountryById = async (req, res, next) => {
  // Extract the Country ID from the request parameters
  const { id } = req.params;

  // Fetch and delete the Country by ID using Mongoose's findByIdAndDelete method
  const deletedCountry = await Country.findByIdAndDelete(id);

  // Check if the Country with the specified ID exists
  if (!deletedCountry) {
    // If not found, send a 404 Not Found response
    return next(new AppError(`Country  ${id}  is not found`, 404));
  }

  // If the Country is successfully deleted, send a 200 OK response with the deleted Country data
  res.status(200).send({
    message: "Country Is Deleted Successfully",
    deletedCountry,
  });
};

// Export the functions to make it accessible to other parts of the application
module.exports = {
  getAllCountries,
  getCountryById,
  createNewCountry,
  deleteCountryById,
};
