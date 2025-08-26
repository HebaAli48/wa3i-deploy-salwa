const AwarenessTool = require("../models/AwarenessTool");
const TargetGroup = require("../models/TargetGroup");
const AppError = require("../utils/AppError");
const fs = require("fs");
const path = require("path");
const multer = require("multer");

const {
  deleteFile,
  renameOrRemoveFile,
} = require("../utils/commonUsedFunctions");
//_________________________________//get all AwarenessTools //_______________________________//

const getAllAwarenessTools = async (req, res, next) => {
  const awarenessTools = await AwarenessTool.find();

  res.status(200).send({
    message: `Awareness tools are sucessfully retrieved`,
    awarenessTools,
  });
};
//_________________________________//get AwarenessTool by Id //_______________________________//

const getAwarenessToolById = async (req, res, next) => {
  // Extract the AwarenessTool ID from the request parameters
  const { id } = req.params;
  // Fetch the AwarenessToolby ID using Mongoose's findById method
  const awarenessTool = await AwarenessTool.findById(id);
  // Check if the AwarenessTool with the specified ID exists
  if (!awarenessTool) {
    // If not found, send a 404 Not Found response
    return next(new AppError(`Awareness tool ${id} is not found`, 404));
  }

  // If the AwarenessTool is found, send a 200 OK response with the AwarenessTool data
  res.status(200).send({
    message: `Awareness tool ${id} is successfully retrieved`,
    awarenessTool,
  });
};
//_________________________________//get AwarenessTool by target group //_______________________________//

const getAwarenessToolByTargetGroup = async (req, res, next) => {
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
  // Fetch the AwarenessTool by targetGroupType using Mongoose's find method
  const awarenessTools = await AwarenessTool.find({
    targetGroupType: targetGroupId,
  });

  // Check if the AwarenessTool with the specified ID exists
  if (!awarenessTools || awarenessTools.length === 0) {
    // If not found, send a 404 Not Found response
    return next(
      new AppError(
        `No Awareness Tools are  Found in target group ${targetGroupId}`,
        404
      )
    );
  }

  // If the AwarenessTool is found, send a 200 OK response with the AwarenessTool data
  res.status(200).send({
    message: ` Awareness Tools of ${targetGroupId} are successfully found`,
    awarenessTools,
  });
};
//_________________________________//create new AwarenessTool //_______________________________//

const createNewAwarenessTool = async (req, res, next) => {
  let awarnessFilePath;

  let awarnessImagePath;
  try {
    // Extract necessary AwarenessTool information from the request body
    const { title, description, targetGroupType, videoLink } = req.body;
    //   console.log("🚀 ~ createNewAwarenessTool ~ req.body:", req.body);
    
    if (req.files) {
      // console.log(req.files);
      const { awarnessFile, awarnessImage } = req.files;
      awarnessFilePath = path.join(
        __dirname,
        "..",
        "uploads",
        "awareness tools",
        "files",
        awarnessFile[0].filename
      );

      awarnessImagePath = path.join(
        __dirname,
        "..",
        "uploads",
        "awareness tools",
        "images",
        awarnessImage[0].filename
      );
      // console.log(awarnessImagePath);
      let createdAwarenessTool = await AwarenessTool.create({
        title,
        description,
        targetGroupType,
        file: awarnessFilePath,
        image: awarnessImagePath,
        videoLink,
      });
      req.foundTargetGroup = undefined;
      // Send a success response indicating Awareness Tool  creation
      res.status(201).send({
        message: `Awareness Tool  created successfully!`,
        createdAwarenessTool,
      });
    } else {
      // If no awarness tools  uploaded images, return a 404 error
      return next(
        new AppError("Awarness tool attachments are not uploaded", 404)
      );
    }
  } catch (error) {
    // Remove files from the file system
    deleteFile(awarnessFilePath);
    deleteFile(awarnessImagePath);

    if (error.message) {
      const errorMsg = error.message || "Erorr in awarenees tool creation";
      return next(new AppError(errorMsg, 400));
    }
  }
};

//_________________________________//edit Awareness Tool by Id //_______________________________//

const editAwarenessToolInfo = async (req, res, next) => {
  const { id } = req.params;

  // Find the awareness tool by its ID
  const foundAwarenessTool = await AwarenessTool.findById(id);

  // If no awareness tool is found with the given ID, return a 404 error
  if (!foundAwarenessTool) {
    return next(new AppError(`Awareness Tool ${id} is not found`, 404));
  }

  // Get the target group type of the found awareness tool
  const currentTargetGroup = foundAwarenessTool.targetGroupType;

  // Find the target group associated with the awareness tool's target group type
  const awarenessToolTargetGroup = await TargetGroup.findById(
    currentTargetGroup
  );

  // If the target group associated with the awareness tool's target group type is not found, return a 404 error
  if (!awarenessToolTargetGroup) {
    return next(
      new AppError(`No Target Group ${currentTargetGroup} is found`, 404)
    );
  }

  // Extract information from the request body
  const { title, description, targetGroupType, videoLink } = req.body;

  // Fetch the target group by its ID
  const foundTargetGroup = await TargetGroup.findById(targetGroupType);

  // If the target group with the specified ID is not found, return a 404 error
  if (!foundTargetGroup) {
    return next(
      new AppError(`No Target Group ${targetGroupType} is found`, 404)
    );
  }

  // Get file and image paths from the found awareness tool
  let { file, image } = foundAwarenessTool;

  // If the target group type of the awareness tool has changed, update file and image paths
  if (foundAwarenessTool.targetGroupType !== req.body.targetGroupType) {
    const newFilepath = file.replaceAll(
      `${foundAwarenessTool.targetGroupType}`,
      `${foundTargetGroup._id}`
    );
    const newImagePath = image.replaceAll(
      `${foundAwarenessTool.targetGroupType}`,
      `${foundTargetGroup._id}`
    );

    // Rename or remove the old file and image paths
    renameOrRemoveFile(file, newFilepath);
    renameOrRemoveFile(image, newImagePath);

    // Update file and image paths in the database
    foundAwarenessTool.file = newFilepath;
    foundAwarenessTool.image = newImagePath;
    await foundAwarenessTool.save();
  }

  // Update the awareness tool with the new information
  const updatedAwarenessTool = await AwarenessTool.findByIdAndUpdate(
    id,
    {
      title,
      description,
      targetGroupType,
      videoLink,
    },
    { new: true }
  );

  // If the updated awareness tool is not found, return a 404 error
  if (!updatedAwarenessTool) {
    return next(new AppError("Awareness Tool Not Found", 404));
  }
  req.foundTargetGroup = undefined;

  // Send a success response with the updated awareness tool information
  res.status(200).send({
    message: "Awareness Tool has been updated successfully",
    updatedAwarenessTool,
  });
};

//_________________________________//edit Awareness Tool File by Id //_______________________________//
const editAwarenessToolFile = async (req, res, next) => {
  let awarenessFilePath;

  try {
    const { id } = req.params;
    const foundAwarenessTool = await AwarenessTool.findById(id);

    if (!foundAwarenessTool) {
      return next(new AppError(`Awareness Tool ${id} is not found`, 404));
    }

    const fileStorage = multer.diskStorage({
      destination: (req, file, cb) => {
        // Setting destination of uploading files
        const awarenessToolFilePath = path.join(
          __dirname,
          "..",
          "uploads",
          "awareness tools",
          "files"
        );
        // Create directories recursively if they don't exist
        fs.mkdirSync(awarenessToolFilePath, { recursive: true });

        // Set the destination path for the file
        cb(null, awarenessToolFilePath);
      },
      filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);

        // Set the filename for the uploaded file, preserving the original file extension
        cb(
          null,
          "awarenessTools_" +
            foundAwarenessTool.targetGroupType +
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
        fileSize: 2 * 1024 * 1024, // 2 MB limit for file size
      },
      fileFilter: fileFilter,
    }).single("newFile");

    upload(req, res, async (err) => {
      if (err) {
        return next(new AppError(`Error uploading file${err}`, 500));
      }
      if (req.file) {
        // console.log(req.file);
        awarenessFilePath = path.join(
          __dirname,
          "..",
          "uploads",
          "awareness tools",
          "files",
          req.file.filename
        );

        const updatedAwarenessTool = await AwarenessTool.findByIdAndUpdate(
          id,
          {
            file: awarenessFilePath,
          },
          { new: true }
        );

        // Delete old file from the file system
        deleteFile(foundAwarenessTool.file);

        // Send a success response
        res.status(200).send({
          message: "Awareness Tool File has been updated successfully",
          updatedAwarenessTool,
        });
      } else {
        // If no file uploaded, return a 404 error
        return next(new AppError("Awareness tool file is not uploaded", 404));
      }
    });
  } catch (error) {
    // Remove files from the file system if an error occurs
    deleteFile(awarenessFilePath);

    // Handle errors
    if (error.message) {
      const errorMsg = error.message || "Error in updating awareness tool file";
      return next(new AppError(errorMsg, 400));
    }
  }
};

//_________________________________//edit Awareness Tool Image by Id //_______________________________//
const editAwarenessToolImage = async (req, res, next) => {
  let awarenessImagePath;

  try {
    const { id } = req.params;
    const foundAwarenessTool = await AwarenessTool.findById(id);

    if (!foundAwarenessTool) {
      return next(new AppError(`Awareness Tool ${id} is not found`, 404));
    }

    const imageStorage = multer.diskStorage({
      destination: (req, file, cb) => {
        // Setting destination of uploading files
        const awarenessToolImagePath = path.join(
          __dirname,
          "..",
          "uploads",
          "awareness tools",
          "images"
        );
        // Create directories recursively if they don't exist
        fs.mkdirSync(awarenessToolImagePath, { recursive: true });

        // Set the destination path for the file
        cb(null, awarenessToolImagePath);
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
          "awarenessTools_" +
            foundAwarenessTool.targetGroupType +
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
        fileSize: 2 * 1024 * 1024, // 2 MB limit for file size
      },
      fileFilter: fileFilter,
    }).single("newImage");

    upload(req, res, async (err) => {
      if (err) {
        return next(new AppError(`Error uploading image ${err}`, 500));
      }
      if (req.file) {
        // console.log(req.file);
        awarenessImagePath = path.join(
          __dirname,
          "..",
          "uploads",
          "awareness tools",
          "images",
          req.file.filename
        );

        const updatedAwarenessTool = await AwarenessTool.findByIdAndUpdate(
          id,
          {
            image: awarenessImagePath,
          },
          { new: true }
        );

        // Delete old file from the file system
        deleteFile(foundAwarenessTool.image);

        // Send a success response
        res.status(200).send({
          message: "Awareness Tool Image has been updated successfully",
          updatedAwarenessTool,
        });
      } else {
        // If no file uploaded, return a 404 error
        return next(new AppError("Awareness tool Image is not uploaded", 404));
      }
    });
  } catch (error) {
    // Remove files from the file system if an error occurs
    deleteFile(awarenessImagePath);

    // Handle errors
    if (error.message) {
      const errorMsg =
        error.message || "Error in updating awareness tool image";
      return next(new AppError(errorMsg, 400));
    }
  }
};

//_________________________________//delete Awareness Tool by Id //_______________________________//

const deleteAwarenessToolById = async (req, res, next) => {
  // Extract the Awareness Tool ID from the request parameters
  const { id } = req.params;
  // Fetch and delete the Awareness Tool by ID using Mongoose's findByIdAndDelete method
  const deletedAwarenessTool = await AwarenessTool.findByIdAndDelete(id);
  // Check if the Awareness Tool with the specified ID exists
  if (!deletedAwarenessTool) {
    // If not found, send a 404 Not Found response
    return next(new AppError(`Awareness Tool   ${id}  is not found`, 404));
  }
  const { file, image } = deletedAwarenessTool;
  // delete all assiociated files related with the Awareness Tool
  deleteFile(file);
  deleteFile(image);

  // If the Awareness Tool is successfully deleted, send a 200 OK response with the deleted Awareness Tool data
  res.status(200).send({
    message:
      "Awareness Tool and associated files have been deleted successfully",
    deletedAwarenessTool,
  });
};

// Export the functions to make it accessible to other parts of the application
module.exports = {
  getAllAwarenessTools,
  getAwarenessToolById,
  getAwarenessToolByTargetGroup,
  createNewAwarenessTool,
  editAwarenessToolInfo,
  editAwarenessToolFile,
  editAwarenessToolImage,
  deleteAwarenessToolById,
};
