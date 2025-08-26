const SafetyGuide = require("../models/SafetyGuide");
const AppError = require("../utils/AppError");
const fs = require("fs");
const path = require("path");
const multer = require("multer");

const {
  deleteFile,
  renameOrRemoveFile,
} = require("../utils/commonUsedFunctions");
//_________________________________//get all SafetyGuides //_______________________________//

const getAllSafetyGuides = async (req, res, next) => {
  const safetyGuides = await SafetyGuide.find();

  res.status(200).send({
    message: `Safety Guides are sucessfully retrieved`,
    safetyGuides,
  });
};
//_________________________________//get SafetyGuide by Id //_______________________________//

const getSafetyGuideById = async (req, res, next) => {
  // Extract the SafetyGuide ID from the request parameters
  const { id } = req.params;
  // Fetch the SafetyGuide by ID using Mongoose's findById method
  const safetyGuide = await SafetyGuide.findById(id);
  // Check if the SafetyGuide with the specified ID exists
  if (!safetyGuide) {
    // If not found, send a 404 Not Found response
    return next(new AppError(` Safety Guide ${id} is not found`, 404));
  }

  // If the SafetyGuide is found, send a 200 OK response with the SafetyGuide data
  res.status(200).send({
    message: `Safety Guide ${id} is successfully retrieved`,
    safetyGuide,
  });
};
//_________________________________//get SafetyGuide by specific type  //_______________________________//

const getSafetyGuideByType = async (req, res, next) => {
  // Extract the type from the request body
  const { safetyGuidetype } = req.body;
  // Fetch the SafetyGuide by type using Mongoose's find method
  const safetyGuide = await SafetyGuide.find({ type: safetyGuidetype });
  // Check if the SafetyGuide with the specified ID exists
  if (!safetyGuide || safetyGuide.length === 0) {
    // If not found, send a 404 Not Found response
    return next(
      new AppError(
        `No Safety Guides  are  Found in target group ${safetyGuidetype}`,
        404
      )
    );
  }

  // If the SafetyGuide is found, send a 200 OK response with the safetyGuide data
  res.status(200).send({
    message: ` safety Guides  of ${safetyGuidetype} are successfully found`,
    safetyGuide,
  });
};
//_________________________________//create new SafetyGuides //_______________________________//

const createNewSafetyGuide = async (req, res, next) => {
  let safetyGuideLogoPath;
  try {
    // Extract necessary safetyGuide information from the request body
    const { name, description, definationTopic, title, titleTopic } = req.body;
    const type = req.body.type.trim().toLowerCase();


    if (req.file) {
      const { safetyGuideLogo } = req.file;
      safetyGuideLogoPath = path.join(
        __dirname,
        "..",
        "uploads",
        "safety guides",
        req.file.filename
      );

      let createdSafetyGuide = await SafetyGuide.create({
        name,
        description,
        definationTopic,
        title,
        titleTopic,
        type,
        logo: safetyGuideLogoPath,
      });
      // Send a success response indicating SafetyGuide  creation
      res.status(201).send({
        message: `Safety Guide  created successfully!`,
        createdSafetyGuide,
      });
    } else {
      // If no Safety Guide  uploaded images, return a 404 error
      return next(new AppError("SafetyGuide Logo is not uploaded", 404));
    }
  } catch (error) {
    // Remove files from the file system
    deleteFile(safetyGuideLogoPath);

    if (error.message) {
      const errorMsg = error.message || "Erorr in SafetyGuide creation";
      return next(new AppError(errorMsg, 400));
    }
  }
};

//_________________________________//edit Safety Guide by Id //_______________________________//

const editSafetyGuideInfo = async (req, res, next) => {
  const { id } = req.params;

  const foundSafetyGuide = await SafetyGuide.findById(id);

  if (!foundSafetyGuide) {
    return next(new AppError(`Safety Guide  ${id} is not found`, 404));
  }

  const { name, description, definationTopic, title, titleTopic } = req.body;
  const type = req.body.type.trim().toLowerCase();

  const updatedSafetyGuide = await SafetyGuide.findByIdAndUpdate(
    id,
    {
      name,
      description,
      definationTopic,
      title,
      titleTopic,
      type,
    },
    { new: true }
  );

  if (!updatedSafetyGuide) {
    return next(new AppError("Safety Guide  Not Found", 404));
  }

  res.status(200).send({
    message: "Safety Guide  has been updated successfully",
    updatedSafetyGuide,
  });
};
//_________________________________//edit SafetyGuide Image by Id //_______________________________//
const editSafetyGuideLogo = async (req, res, next) => {
  const { id } = req.params;
  const foundSafetyGuide = await SafetyGuide.findById(id);

  if (!foundSafetyGuide) {
    return next(new AppError(`Safety Guide group ${id} is not found`, 404));
  }
  // console.log(foundSafetyGuide);
  let logoImagePath;

  if (req.file) {
    // console.log("in if condition");
    // Construct an array of logo Image Path
    logoImagePath = path.join(
      __dirname,
      "..",
      "uploads",
      "safety guides",
      req.file.filename
    );
    console.log(logoImagePath);
    const { logo } = foundSafetyGuide;
    deleteFile(logo);
    // console.log("type", req.file.mimetype);
    // console.log("1", logoImagePath);

    const updatedSafetyGuide = await SafetyGuide.findByIdAndUpdate(
      id,
      {
        LogoImage: logoImagePath,
      },
      { new: true }
    );
    if (!updatedSafetyGuide) {
      return next(new AppError("Safety Guide Not Found", 404));
    }
    // Send a success response indicating Important topic  creation
    res.status(200).send({
      message: "Safety Guide Logo has been updated successfully",
      updatedSafetyGuide,
    });
  } else {
    // If no important topic group uploaded images, return a 404 error
    return next(new AppError("Safety Guide image is not uploaded", 404));
  }
};

//_________________________________//delete SafetyGuide by Id //_______________________________//

const deleteSafetyGuideById = async (req, res, next) => {
  // Extract the Safety Guide ID from the request parameters
  const { id } = req.params;
  // Fetch and delete the Safety Guide by ID using Mongoose's findByIdAndDelete method
  const deletedSafetyGuide = await SafetyGuide.findByIdAndDelete(id);
  // Check if the Safety Guide with the specified ID exists
  if (!deletedSafetyGuide) {
    // If not found, send a 404 Not Found response
    return next(new AppError(`Safety Guide   ${id}  is not found`, 404));
  }
  const { logo } = deletedSafetyGuide;
  // delete all assiociated files related with the Safety Guide
  deleteFile(logo);

  // If the Safety Guide is successfully deleted, send a 200 OK response with the deleted Safety Guide data
  res.status(200).send({
    message: "Safety Guide and associated files have been deleted successfully",
    deletedSafetyGuide,
  });
};

// Export the functions to make it accessible to other parts of the application
module.exports = {
  getAllSafetyGuides,
  getSafetyGuideById,
  getSafetyGuideByType,
  createNewSafetyGuide,
  editSafetyGuideInfo,
  editSafetyGuideLogo,
  deleteSafetyGuideById,
};
