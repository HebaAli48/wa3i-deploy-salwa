const Research = require("../models/Research");
const TargetGroup = require("../models/TargetGroup");

const AppError = require("../utils/AppError");
const fs = require("fs");
const path = require("path");
const multer = require("multer");

const {
  deleteFile,
  renameOrRemoveFile,
} = require("../utils/commonUsedFunctions");
//_________________________________//get all Researches //_______________________________//

const getAllResearches = async (req, res, next) => {
  const researches = await Research.find();
  res.status(200).send({
    message: `Researches are sucessfully retrieved`,
    researches,
  });
};
//_________________________________//get Research by Id //_______________________________//

const getResearchById = async (req, res, next) => {
  // Extract the Research ID from the request parameters
  const { id } = req.params;
  // Fetch the Researchby ID using Mongoose's findById method
  const research = await Research.findById(id);
  // Check if the Research with the specified ID exists
  if (!research) {
    // If not found, send a 404 Not Found response
    return next(new AppError(`Research  ${id} is not found`, 404));
  }

  // If the Research is found, send a 200 OK response with the Research data
  res.status(200).send({
    message: `Research ${id} is successfully retrieved`,
    research,
  });
};
//_________________________________//get Research by target group //_______________________________//

const getResearchByTargetGroup = async (req, res, next) => {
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
  // Fetch the Research by targetGroupType using Mongoose's find method
  const researches = await Research.find({ targetGroupType: targetGroupId });
  // Check if the Research with the specified ID exists
  if (!researches || researches.length === 0) {
    // If not found, send a 404 Not Found response
    return next(
      new AppError(
        `No researches are  Found in target group ${targetGroupId}`,
        404
      )
    );
  }

  // If the Research is found, send a 200 OK response with the Research data
  res.status(200).send({
    message: ` researches of ${targetGroupId} are successfully found`,
    researches,
  });
};
//_________________________________//create new Research //_______________________________//

const createNewResearch = async (req, res, next) => {
  let researchFilePath;

  let researchImagePath;
  try {
    // Extract necessary Research information from the request body
    const { title, description, targetGroupType, videoLink } = req.body;
    //   console.log("🚀 ~ createNewResearch ~ req.body:", req.body);
   
    if (req.files) {
      // console.log(req.files);
      const { researchFile, researchImage } = req.files;
      researchFilePath = path.join(
        __dirname,
        "..",
        "uploads",
        "researches",
        "files",
        researchFile[0].filename
      );

      researchImagePath = path.join(
        __dirname,
        "..",
        "uploads",
        "researches",
        "images",
        researchImage[0].filename
      );
      // console.log(researchImagePath);
      let createdResearch = await Research.create({
        title,
        description,
        targetGroupType,
        file: researchFilePath,
        image: researchImagePath,
        videoLink,
      });
      req.foundTargetGroup = undefined;

      // Send a success response indicating Research  creation
      res.status(201).send({
        message: `research created successfully!`,
        createdResearch,
      });
    } else {
      // If no research s  uploaded images, return a 404 error
      return next(new AppError("research  attachments are not uploaded", 404));
    }
  } catch (error) {
    // Remove files from the file system
    deleteFile(researchFilePath);
    deleteFile(researchImagePath);

    if (error.message) {
      const errorMsg = error.message || "Erorr in event creation";
      return next(new AppError(errorMsg, 400));
    }
  }
};

//_________________________________//edit Awareness  by Id //_______________________________//

const editResearchInfo = async (req, res, next) => {
  const { id } = req.params;

  const foundResearch = await Research.findById(id);

  if (!foundResearch) {
    return next(new AppError(`Research ${id} is not found`, 404));
  }
  // Get the target group type of the found research
  const currentTargetGroup = foundResearch.targetGroupType;

  // Find the target group associated with the research's target group type
  const researchTargetGroup = await TargetGroup.findById(currentTargetGroup);

  // If the target group associated with the research's target group type is not found, return a 404 error
  if (!researchTargetGroup) {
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
  let { file, image } = foundResearch;

  if (foundResearch.targetGroupType !== req.body.targetGroupType) {
    const newFilepath = file.replaceAll(
      `${foundResearch.targetGroupType}`,
      `${foundTargetGroup._id}`
    );
    const newImagePath = image.replaceAll(
      `${foundResearch.targetGroupType}`,
      `${foundTargetGroup._id}`
    );

    renameOrRemoveFile(file, newFilepath);
    renameOrRemoveFile(image, newImagePath);

    // Update file paths in the database or file system
    foundResearch.file = newFilepath;
    foundResearch.image = newImagePath;
    await foundResearch.save();
  }

  const updatedResearch = await Research.findByIdAndUpdate(
    id,
    {
      title,
      description,
      targetGroupType,
      videoLink,
    },
    { new: true }
  );

  if (!updatedResearch) {
    return next(new AppError("Research is Not Found", 404));
  }
  req.foundTargetGroup = undefined;

  res.status(200).send({
    message: "Researches  has been updated successfully",
    updatedResearch,
  });
};
//_________________________________//edit research  File by Id //_______________________________//
const editResearchFile = async (req, res, next) => {
  let researchFilePath;

  try {
    const { id } = req.params;
    const foundResearch = await Research.findById(id);

    if (!foundResearch) {
      return next(new AppError(`Research ${id} is not found`, 404));
    }

    const fileStorage = multer.diskStorage({
      destination: (req, file, cb) => {
        // Setting destination of uploading files
        const ResearchFilePath = path.join(
          __dirname,
          "..",
          "uploads",
          "researches",
          "files"
        );
        // Create directories recursively if they don't exist
        fs.mkdirSync(ResearchFilePath, { recursive: true });

        // Set the destination path for the file
        cb(null, ResearchFilePath);
      },
      filename: (req, file, cb) => {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);

        // Set the filename for the uploaded file, preserving the original file extension
        cb(
          null,
          "Researches_" +
            foundResearch.targetGroupType +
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
        researchFilePath = path.join(
          __dirname,
          "..",
          "uploads",
          "researches",
          "files",
          req.file.filename
        );

        const updatedResearch = await Research.findByIdAndUpdate(
          id,
          {
            file: researchFilePath,
          },
          { new: true }
        );

        // Delete old file from the file system
        deleteFile(foundResearch.file);

        // Send a success response
        res.status(200).send({
          message: "research  File has been updated successfully",
          updatedResearch,
        });
      } else {
        // If no file uploaded, return a 404 error
        return next(new AppError("research  file is not uploaded", 404));
      }
    });
  } catch (error) {
    // Remove files from the file system if an error occurs
    deleteFile(researchFilePath);

    // Handle errors
    if (error.message) {
      const errorMsg = error.message || "Error in updating research  file";
      return next(new AppError(errorMsg, 400));
    }
  }
};

//_________________________________//edit research  Image by Id //_______________________________//
const editResearchImage = async (req, res, next) => {
  let researchImagePath;

  try {
    const { id } = req.params;
    const foundResearch = await Research.findById(id);

    if (!foundResearch) {
      return next(new AppError(`research  ${id} is not found`, 404));
    }

    const imageStorage = multer.diskStorage({
      destination: (req, file, cb) => {
        // Setting destination of uploading files
        const ResearchImagePath = path.join(
          __dirname,
          "..",
          "uploads",
          "researches",
          "images"
        );
        // Create directories recursively if they don't exist
        fs.mkdirSync(ResearchImagePath, { recursive: true });

        // Set the destination path for the file
        cb(null, ResearchImagePath);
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
          "Researches_" +
            foundResearch.targetGroupType +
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
        researchImagePath = path.join(
          __dirname,
          "..",
          "uploads",
          "research s",
          "images",
          req.file.filename
        );

        const updatedResearch = await Research.findByIdAndUpdate(
          id,
          {
            image: researchImagePath,
          },
          { new: true }
        );

        // Delete old file from the file system
        deleteFile(foundResearch.image);

        // Send a success response
        res.status(200).send({
          message: "Research Image has been updated successfully",
          updatedResearch,
        });
      } else {
        // If no file uploaded, return a 404 error
        return next(new AppError("Research  Image is not uploaded", 404));
      }
    });
  } catch (error) {
    // Remove files from the file system if an error occurs
    deleteFile(researchImagePath);

    // Handle errors
    if (error.message) {
      const errorMsg = error.message || "Error in updating research  image";
      return next(new AppError(errorMsg, 400));
    }
  }
};

//_________________________________//delete research  by Id //_______________________________//

const deleteResearchById = async (req, res, next) => {
  // Extract the research  ID from the request parameters
  const { id } = req.params;
  // Fetch and delete the research  by ID using Mongoose's findByIdAndDelete method
  const deletedResearch = await Research.findByIdAndDelete(id);
  // Check if the research  with the specified ID exists
  if (!deletedResearch) {
    // If not found, send a 404 Not Found response
    return next(new AppError(`research ${id}  is not found`, 404));
  }
  const { file, image } = deletedResearch;
  // delete all assiociated files related wwith the iresearch
  deleteFile(file);
  deleteFile(image);

  // If the research  is successfully deleted, send a 200 OK response with the deleted research  data
  res.status(200).send({
    message: "research and associated files have been deleted successfully",
    deletedResearch,
  });
};

// Export the functions to make it accessible to other parts of the application
module.exports = {
  getAllResearches,
  getResearchById,
  getResearchByTargetGroup,
  createNewResearch,
  editResearchInfo,
  editResearchFile,
  editResearchImage,
  deleteResearchById,
};
