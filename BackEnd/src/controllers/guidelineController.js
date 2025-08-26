const Guideline = require("../models/Guideline");
const TargetGroup = require("../models/TargetGroup");

const AppError = require("../utils/AppError");
const fs = require("fs");
const path = require("path");
const multer = require("multer");

const {
  deleteFile,
  renameOrRemoveFile,
} = require("../utils/commonUsedFunctions");
//_________________________________//get all Guidelines //_______________________________//

const getAllGuidelines = async (req, res, next) => {
  const guidelines = await Guideline.find();
  res.status(200).send({
    message: `Guidelines are sucessfully retrieved`,
    guidelines,
  });
};
//_________________________________//get Guideline by Id //_______________________________//

const getGuidelinesById = async (req, res, next) => {
  // Extract the Guidelines ID from the request parameters
  const { id } = req.params;
  // Fetch the Guidelines by ID using Mongoose's findById method
  const guideline = await Guideline.findById(id);
  // Check if the AwarenessTool with the specified ID exists
  if (!guideline) {
    // If not found, send a 404 Not Found response
    return next(new AppError(`Guideline ${id} is not found`, 404));
  }

  // If the AwarenessTool is found, send a 200 OK response with the AwarenessTool data
  res.status(200).send({
    message: `Guideline ${id} is successfully retrieved`,
    guideline,
  });
};
//_________________________________//get Guidelines by target group //_______________________________//

const getGuidelineTargetGroup = async (req, res, next) => {
  // Extract the target group ID from the request body
  const { targetGroupId } = req.body;
  // Fetch the target group by id  using Mongoose's findById method
  const foundTargetGroup = await TargetGroup.findById(targetGroupId);
  // Check if the foundTargetGroup with the specified ID exists
  if (!foundTargetGroup) {
    // If not found, send a 404 Not Found response
    return next(
      new AppError(`No Target Group ${targetGroupId}is found  `, 404)
    );
  }

  // Fetch the Guideline by targetGroupType using Mongoose's find method
  const guidelines = await Guideline.find({ targetGroupType: targetGroupId });
  // Check if the AwarenessTool with the specified ID exists
  if (!guidelines || guidelines.length === 0) {
    // If not found, send a 404 Not Found response
    return next(
      new AppError(
        `No guidelines are  Found in target group ${targetGroupId}`,
        404
      )
    );
  }

  // If the guideline is found, send a 200 OK response with the guideline data
  res.status(200).send({
    message: ` Guidelines of ${targetGroupId} are successfully found`,
    guidelines,
  });
};
//_________________________________//create new guideline //_______________________________//

const createGuideline = async (req, res, next) => {
  let guidelineFilePath;

  let guidelineImagePath;
  try {
    // Extract necessary guideline information from the request body
    const { title, description, targetGroupType, videoLink } = req.body;
    // console.log("🚀 ~ createNewAwarenessTool ~ req.body:", req.body);

    if (req.files) {
      // console.log(req.files);
      const { guidelineFile, guidelineImage } = req.files;
      guidelineFilePath = path.join(
        __dirname,
        "..",
        "uploads",
        "guidelines",
        "files",
        guidelineFile[0].filename
      );

      guidelineImagePath = path.join(
        __dirname,
        "..",
        "uploads",
        "guidelines",
        "images",
        guidelineImage[0].filename
      );
      let createdGuideline = await Guideline.create({
        title,
        description,
        targetGroupType,
        file: guidelineFilePath,
        image: guidelineImagePath,
        videoLink,
      });
      req.foundTargetGroup = undefined;

      // Send a success response indicating guideline  creation
      res.status(201).send({
        message: `guideline  created successfully!`,
        createdGuideline,
      });
    } else {
      // If no guidelines  uploaded images, return a 404 error
      return next(new AppError("guideline attachments are not uploaded", 404));
    }
  } catch (error) {
    // Remove files from the file system
    deleteFile(guidelineFilePath);
    deleteFile(guidelineImagePath);

    if (error.message) {
      const errorMsg = error.message || "Erorr in guideline creation";
      return next(new AppError(errorMsg, 400));
    }
  }
};

//_________________________________//edit Guideline Tool by Id //_______________________________//

const editGuidelineInfo = async (req, res, next) => {
  const { id } = req.params;

  const foundGuideline = await Guideline.findById(id);

  if (!foundGuideline) {
    return next(new AppError(`Guideline  ${id} is not found`, 404));
  }
  // Get the target group type of the found guideline
  const currentTargetGroup = foundGuideline.targetGroupType;

  // Find the target group associated with the guideline's target group type
  const guidelineTargetGroup = await TargetGroup.findById(currentTargetGroup);

  // If the target group associated with the guideline's target group type is not found, return a 404 error
  if (!guidelineTargetGroup) {
    return next(
      new AppError(`No Target Group ${currentTargetGroup} is found`, 404)
    );
  }

  const { title, description, targetGroupType, videoLink } = req.body;
  // Fetch the target group by its ID
  const foundTargetGroup = await TargetGroup.findById(targetGroupType);

  // If the target group with the specified ID is not found, return a 404 error
  if (!foundTargetGroup) {
    return next(
      new AppError(`No Target Group ${targetGroupType} is found`, 404)
    );
  }
  let { file, image } = foundGuideline;

  if (foundGuideline.targetGroupType !== req.body.targetGroupType) {
    const newFilepath = file.replaceAll(
      `${foundGuideline.targetGroupType}`,
      `${foundTargetGroup._id}`
    );
    const newImagePath = image.replaceAll(
      `${foundGuideline.targetGroupType}`,
      `${foundTargetGroup._id}`
    );

    renameOrRemoveFile(file, newFilepath);
    renameOrRemoveFile(image, newImagePath);

    // Update file paths in the database or file system
    foundGuideline.file = newFilepath;
    foundGuideline.image = newImagePath;
    await foundGuideline.save();
  }

  const updatedGuideline = await Guideline.findByIdAndUpdate(
    id,
    {
      title,
      description,
      targetGroupType,
      videoLink,
    },
    { new: true }
  );

  if (!updatedGuideline) {
    return next(new AppError("  Guideline Not Found", 404));
  }
  req.foundTargetGroup = undefined;

  res.status(200).send({
    message: "Guideline  has been updated successfully",
    updatedGuideline,
  });
};
//_________________________________//edit Guideline Tool File by Id //_______________________________//
const editGuidelineFile = async (req, res, next) => {
  let guidelineFilePath;

  try {
    const { id } = req.params;
    const foundGuideline = await Guideline.findById(id);

    if (!foundGuideline) {
      return next(new AppError(`Guideline ${id} is not found`, 404));
    }

    const fileStorage = multer.diskStorage({
      destination: (req, file, cb) => {
        // Setting destination of uploading files
        const guidelineFilePath = path.join(
          __dirname,
          "..",
          "uploads",
          "guidelines",
          "files"
        );
        // Create directories recursively if they don't exist
        fs.mkdirSync(guidelineFilePath, { recursive: true });

        // Set the destination path for the file
        cb(null, guidelineFilePath);
      },
      filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);

        // Set the filename for the uploaded file, preserving the original file extension
        cb(
          null,
          "guideline_" +
            foundGuideline.targetGroupType +
            "_file_" +
            uniqueSuffix +
            ".pdf"
        );
      },
    });

    const fileFilter = (req, file, cb) => {
      if (file.mimetype === "application/pdf") {
        // Check file type to be pdf
        cb(null, true);
      } else {
        cb(null, false);
      }
    };

    // Multer instance for uploading files
    const upload = multer({
      storage: fileStorage,
      limits: {
        fileSize: 15 * 1024 * 1024, // 15 MB limit for file size
      },
      fileFilter: fileFilter,
    }).single("newFile");

    upload(req, res, async (err) => {
      if (err) {
        return next(new AppError(`Error uploading file${err}`, 500));
      }
      if (req.file) {
        // console.log(req.file);
        guidelineFilePath = path.join(
          __dirname,
          "..",
          "uploads",
          "guidelines",
          "files",
          req.file.filename
        );

        const updatedGuideline = await Guideline.findByIdAndUpdate(
          id,
          {
            file: guidelineFilePath,
          },
          { new: true }
        );

        // Delete old file from the file system
        deleteFile(foundGuideline.file);

        // Send a success response
        res.status(200).send({
          message: "GuideLine File has been updated successfully",
          updatedGuideline,
        });
      } else {
        // If no file uploaded, return a 404 error
        return next(new AppError("GuideLine file is not uploaded", 404));
      }
    });
  } catch (error) {
    // Remove files from the file system if an error occurs
    deleteFile(guidelineFilePath);

    // Handle errors
    if (error.message) {
      const errorMsg = error.message || "Error in updating guideline file";
      return next(new AppError(errorMsg, 400));
    }
  }
};

//_________________________________//edit Guideline Image by Id //_______________________________//
const editGuidelineImage = async (req, res, next) => {
  let guidelineImagePath;

  try {
    const { id } = req.params;
    const foundGuideline = await Guideline.findById(id);

    if (!foundGuideline) {
      return next(new AppError(`Guideline ${id} is not found`, 404));
    }

    const imageStorage = multer.diskStorage({
      destination: (req, file, cb) => {
        // Setting destination of uploading files
        const guidelineImagePath = path.join(
          __dirname,
          "..",
          "uploads",
          "guidelines",
          "images"
        );
        // Create directories recursively if they don't exist
        fs.mkdirSync(guidelineImagePath, { recursive: true });

        // Set the destination path for the file
        cb(null, guidelineImagePath);
      },
      filename: (req, file, cb) => {
        const originalFilename = file.originalname;

        // Extract the file extension
        const fileExtension = originalFilename.split(".").pop();

        // Generate a unique filename for the uploaded file
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);

        // Set the filename for the uploaded file, preserving the original file extension
        cb(
          null,
          "guideline_" +
            foundGuideline.targetGroupType +
            "_image_" +
            uniqueSuffix +
            "." +
            fileExtension
        );
      },
    });

    const fileFilter = (req, file, cb) => {
      if (
        file.mimetype === "image/png" ||
        file.mimetype === "image/jpg" ||
        file.mimetype === "image/jpeg"
      ) {
        // Check file type to be pdf
        cb(null, true);
      } else {
        cb(null, false);
      }
    };

    // Multer instance for uploading files
    const upload = multer({
      storage: imageStorage,
      limits: {
        fileSize: 15 * 1024 * 1024, // 15 MB limit for file size
      },
      fileFilter: fileFilter,
    }).single("newImage");

    upload(req, res, async (err) => {
      if (err) {
        return next(new AppError(`Error uploading image ${err}`, 500));
      }
      if (req.file) {
        // console.log(req.file);
        guidelineImagePath = path.join(
          __dirname,
          "..",
          "uploads",
          "guidelines",
          "images",
          req.file.filename
        );

        const updatedGuideline = await Guideline.findByIdAndUpdate(
          id,
          {
            image: guidelineImagePath,
          },
          { new: true }
        );

        // Delete old file from the file system
        deleteFile(foundGuideline.image);

        // Send a success response
        res.status(200).send({
          message: "Guideline Image has been updated successfully",
          updatedGuideline,
        });
      } else {
        // If no file uploaded, return a 404 error
        return next(new AppError("Guideline Image is not uploaded", 404));
      }
    });
  } catch (error) {
    // Remove files from the file system if an error occurs
    deleteFile(guidelineImagePath);

    // Handle errors
    if (error.message) {
      const errorMsg =
        error.message || "Error in updating awareness tool image";
      return next(new AppError(errorMsg, 400));
    }
  }
};

//_________________________________//delete Guideline by Id //_______________________________//

const deleteGuidelineById = async (req, res, next) => {
  // Extract the Guideline ID from the request parameters
  const { id } = req.params;
  // Fetch and delete the Guideline by ID using Mongoose's findByIdAndDelete method
  const deletedGuideline = await Guideline.findByIdAndDelete(id);
  // Check if the Guideline with the specified ID exists
  if (!deletedGuideline) {
    // If not found, send a 404 Not Found response
    return next(new AppError(`Guideline   ${id}  is not found`, 404));
  }
  const { file, image } = deletedGuideline;
  // delete all assiociated files related with the Guideline
  deleteFile(file);
  deleteFile(image);

  // If the Guideline is successfully deleted, send a 200 OK response with the deleted Guideline data
  res.status(200).send({
    message: "Guideline and associated files have been deleted successfully",
    deletedGuideline,
  });
};

// Export the functions to make it accessible to other parts of the application
module.exports = {
  getAllGuidelines,
  getGuidelinesById,
  getGuidelineTargetGroup,
  createGuideline,
  editGuidelineInfo,
  editGuidelineFile,
  editGuidelineImage,
  deleteGuidelineById,
};
