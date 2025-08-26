const ImportantTopic = require("../models/ImportantTopic");
const ImportantTopicGroup = require("../models/ImportantTopicGroup");
const TargetGroup = require("../models/TargetGroup");
const Event = require("../models/Event");
const AppError = require("../utils/AppError");
const fs = require("fs");
const path = require("path");
const { deleteFile } = require("../utils/commonUsedFunctions");

//_________________________________//get all categories of  Important Topic groups  //_______________________________//

const getAllCategories = async (req, res, next) => {
  const categoryEnum = ImportantTopicGroup.schema
    .path("category")
    .enumValues.sort();
  res.status(200).json({
    message: "categories of important topic retrieved sucessfully",
    categories: categoryEnum,
  });
};

//_________________________________//get all Important Topic groups  //_______________________________//

const getAllImportantTopicGroups = async (req, res, next) => {
  const importantTopicsGroups = await ImportantTopicGroup.find();
  res.status(200).send({
    message: `Important Topics groups are sucessfully retrieved`,
    importantTopicsGroups,
  });
};
//_________________________________//get Important Topic group  by Id //_______________________________//

const getImportantTopicGroupById = async (req, res, next) => {
  // Extract the Important Topic group ID from the request parameters
  const { id } = req.params;
  // Fetch the Important Topic group by ID using Mongoose's findById method
  const importantTopicGroup = await ImportantTopicGroup.findById(id);
  // Check if the Important Topic group with the specified ID exists
  if (!importantTopicGroup) {
    // If not found, send a 404 Not Found response
    return next(new AppError(`Important Topic Group ${id} is not found`, 404));
  }

  // If the Important Topic Group is found, send a 200 OK response with the Important Topic data
  res.status(200).send({
    message: `Important Topic Group ${id} is successfully retrieved`,
    importantTopicGroup,
  });
};
//_________________________________//get Important Topic group  category  //_______________________________//

const getImportantTopicGroupByCategory = async (req, res, next) => {
  // Extract the Important Topic group categoryType from the request parameters
  const { categoryType } = req.body;
  // Fetch the Important Topic group by categoryType using Mongoose's findById method
  const importantTopicGroup = await ImportantTopicGroup.find({
    category: categoryType,
  });
  // Check if the Important Topic group with the specified ID exists
  if (!importantTopicGroup) {
    // If not found, send a 404 Not Found response
    return next(
      new AppError(
        `Important Topic Group in category ${categoryType} is not found`,
        404
      )
    );
  }

  // If the Important Topic Group is found, send a 200 OK response with the Important Topic data
  res.status(200).send({
    message: `Important Topic Group in category ${categoryType} is successfully retrieved`,
    importantTopicGroup,
  });
};
//_________________________________//get  Important Topic Group by target group and category //_______________________________//
const getAllImportantTopicGroupByCategoryAndTargetGroup = async (
  req,
  res,
  next
) => {
  // Extract necessary important topic information from the request body
  const targetGroup = req.body.targetGroup.trim().toLowerCase();
  const categoryType = req.body.categoryType.trim().toLowerCase();

  // Find target group in the database that match the specified targetGroup
  const foundTargetGroup = await TargetGroup.findOne({
    type: targetGroup,
  });

  // If no target group is found for the specified targetGroup, return a 404 error
  if (!foundTargetGroup) {
    return next(new AppError(`Target group ${targetGroup} is not found`, 404));
  }

  // Find important Topics group in the database that match the specified category type
  const foundImportantTopicWithCertainTargetGroups = await ImportantTopic.find({
    targetGroupType: foundTargetGroup.id,
  });

  // Array to store results for each ImportantTopicGroup
  let importantTopicGroups = [];

  // Iterate through each ImportantTopicGroup and find related ImportantTopicGroups
  for (const foundImportantTopicWithCertainTargetGroup of foundImportantTopicWithCertainTargetGroups) {
    const topics = await ImportantTopicGroup.find({
      category: categoryType,
      _id: foundImportantTopicWithCertainTargetGroup.importantTopicGroupType,
    });
    importantTopicGroups = importantTopicGroups.concat(topics);
  }

  // If no important topics group is found for the specified category type, return a 404 error
  if (!importantTopicGroups || importantTopicGroups.length === 0) {
    return next(
      new AppError(`No important topics found in category ${categoryType}`, 404)
    );
  }

  // If important topics are found, send a success response with a message and the list of events
  res.status(200).send({
    message: `Important topics of category ${categoryType} and target group ${targetGroup} are found`,
    importantTopicGroups,
  });
};
//_________________________________//create new Important Topic group //_______________________________//

// const deleteFile = (filePath) => {
//   const fileName = filePath.split("\\").pop();
//   fs.unlink(filePath, (err) => {
//     if (err) {
//       // Handle errors if unable to delete the file
//       console.error(`Error deleting file ${filePath}:`, err);
//     } else {
//       console.log(`File ${fileName} deleted successfully`);
//     }
//   });
// };

const createNewImportantTopicGroup = async (req, res, next) => {
  let logoImagePath;
  try {
    // Extract necessary important topic group information from the request body
    const { description } = req.body;
    const category = req.body.category.trim().toLowerCase();
    const name = req.body.name.trim().toLowerCase();

    if (req.file) {
      // Construct the logo image path
      logoImagePath = path.join(
        __dirname,
        "..",
        "uploads",
        "important topics groups",
        req.file.filename
      );

      if (await ImportantTopicGroup.findOne({ name })) {
        // If name exists, delete the uploaded file and send a 409 Conflict response
        deleteFile(logoImagePath);
        return next(
          new AppError(`This important topic group already exists`, 409)
        );
      }

      // Create a new Important topic group with the provided information and logo image path
      let createdImportantTopicGroup = await ImportantTopicGroup.create({
        category,
        description,
        name,
        LogoImage: logoImagePath,
      });

      // Send a success response indicating Important topic creation
      res.status(201).send({
        message: `Important topic group created successfully!`,
        createdImportantTopicGroup,
      });
    } else {
      // If no important topic group uploaded images, return a 404 error
      return next(
        new AppError("Important topic group logo is not uploaded", 404)
      );
    }
  } catch (error) {
    // If an error occurs, delete the uploaded file
    if (logoImagePath) {
      deleteFile(logoImagePath);
    }
    return next(
      new AppError(
        `Error in important topic group creation: ${error}`,
        400,
        error
      )
    );
  }
};

//_________________________________//edit Important Topic group by Id //_______________________________//

const editImportantTopicGroupInfo = async (req, res, next) => {
  const { id } = req.params;
  const foundImportantTopicGroup = await ImportantTopicGroup.findById(id);

  if (!foundImportantTopicGroup) {
    return next(new AppError(`Important topic group ${id} is not found`, 404));
  }

  const { description, name } = req.body;
  const category = req.body.category.trim().toLowerCase();

  const updatedImportantTopicGroup =
    await ImportantTopicGroup.findByIdAndUpdate(
      id,
      {
        category,
        description,
        name,
      },
      { new: true }
    );

  if (!updatedImportantTopicGroup) {
    return next(new AppError("Important topic group Not Found", 404));
  }

  res.status(200).send({
    message: "Important topic group has been updated successfully",
    updatedImportantTopicGroup,
  });
};
//_________________________________//change  Important Topic group  logo by Id //_______________________________//
const editImportantTopicGroupLogo = async (req, res, next) => {
  const { id } = req.params;
  const foundImportantTopicGroup = await ImportantTopicGroup.findById(id);

  if (!foundImportantTopicGroup) {
    return next(new AppError(`Important topic group ${id} is not found`, 404));
  }
  // console.log(foundImportantTopicGroup);
  let logoImagePath;

  if (req.file) {
    // console.log("in if condition");
    // Construct an array of logo Image Path
    logoImagePath = path.join(
      __dirname,
      "..",
      "uploads",
      "important topics groups",
      req.file.filename
    );
    console.log(logoImagePath);
    const { LogoImage } = foundImportantTopicGroup;
    deleteFile(LogoImage);
    // console.log("type", req.file.mimetype);
    // console.log("1", logoImagePath);

    const updatedImportantTopicGroup =
      await ImportantTopicGroup.findByIdAndUpdate(
        id,
        {
          LogoImage: logoImagePath,
        },
        { new: true }
      );
    if (!updatedImportantTopicGroup) {
      return next(new AppError("Important topic group Not Found", 404));
    }
    // Send a success response indicating Important topic  creation
    res.status(200).send({
      message: "Important topic group Logo has been updated successfully",
      updatedImportantTopicGroup,
    });
  } else {
    // If no important topic group uploaded images, return a 404 error
    return next(new AppError("Important topic image is not uploaded", 404));
  }
};

//_________________________________//delete Important Topic group  by Id //_______________________________//

const deleteImportantTopicGroupById = async (req, res, next) => {
  // Extract the important topic group ID from the request parameters
  const { id } = req.params;
  // Fetch and delete the important topic group by ID using Mongoose's findByIdAndDelete method
  const deletedImportantTopicGroup =
    await ImportantTopicGroup.findByIdAndDelete(id);
  // Check if the important topic group with the specified ID exists
  if (!deletedImportantTopicGroup) {
    // If not found, send a 404 Not Found response
    return next(
      new AppError(`Important topic group  ${id}  is not found`, 404)
    );
  }
  // Extract the logo image  from the found important topic group

  const { LogoImage } = deletedImportantTopicGroup;

  // delete all assiociated files related wwith the important topic group
  deleteFile(LogoImage);
  // If the important topic group is successfully deleted, send a 200 OK response with the deleted important topic data
  res.status(200).send({
    message:
      "Important topic group and associated files have been deleted successfully",
    deletedImportantTopicGroup,
  });
};

// Export the functions to make it accessible to other parts of the application
module.exports = {
  getAllCategories,
  getAllImportantTopicGroups,
  getImportantTopicGroupById,
  getImportantTopicGroupByCategory,
  getAllImportantTopicGroupByCategoryAndTargetGroup,
  createNewImportantTopicGroup,
  editImportantTopicGroupInfo,
  editImportantTopicGroupLogo,
  deleteImportantTopicGroupById,
};
