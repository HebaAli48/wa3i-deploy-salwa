const ImportantTopic = require("../models/ImportantTopic");
const ImportantTopicGroup = require("../models/ImportantTopicGroup");
const SectionLayout = require("../models/SectionLayout");
const TargetGroup = require("../models/TargetGroup");
const AppError = require("../utils/AppError");
const fs = require("fs");
const path = require("path");
const { translations } = require("../utils/localization");

//_________________________________//get all Important Topics //_______________________________//

const getAllImportantTopics = async (req, res, next) => {
  // Extract and validate query parameters
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 10));
  const search = req.query.search?.trim() || "";
  const category = req.query.category?.trim() || "";
  const status = req.query.status?.trim() || "";

  // console.log("Requested page:", page, "Limit:", limit);

  const query = {};

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
    ];
  }

  if (category) query.category = category;
  if (status) query.status = status;

  const [importantTopics, totalCount] = await Promise.all([
    ImportantTopic.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    ImportantTopic.countDocuments(query),
  ]);

  const totalPages = Math.ceil(totalCount / limit);
  const currentPage = totalCount > 0 ? Math.min(page, totalPages) : 1;

  // console.log(
  //   `Fetched ${importantTopics.length} records (Page ${currentPage}/${totalPages})`
  // );

  res.status(200).send({
    message: translations.importantTopicsRetrieved,
    data: {
      importantTopics,
      totalCount,
      currentPage,
      totalPages,
      hasNextPage: currentPage < totalPages,
      hasPrevPage: currentPage > 1,
      limit,
    },
  });
};

//_________________________________//get all categories  //_______________________________//

const getAllPossibleSCategories = async (req, res, next) => {
  const categoryEnum = ImportantTopic.schema.path("category").enumValues.sort();
  res.status(200).send({
    message: translations.categoriesRetrieved,
    categories: categoryEnum,
  });
};
//_________________________________//get all statuses  //_______________________________//

const getAllPossiblesStatuses = async (req, res, next) => {
  const statusenum = ImportantTopic.schema.path("status").enumValues.sort();
  res.status(200).send({
    message: translations.statusesRetrieved,
    statuses: statusenum,
  });
};
//_________________________________//get Important Topic by Id //_______________________________//

const getImportantTopicById = async (req, res, next) => {
  // Extract the Important Topic ID from the request parameters
  const { id } = req.params;
  // Fetch the Important Topicby ID using Mongoose's findById method
  const importantTopic = await ImportantTopic.findById(id);
  // Check if the Important Topic with the specified ID exists
  if (!importantTopic) {
    // If not found, send a 404 Not Found response
    return next(new AppError(`${translations.importantTopicNotFound}`, 404));
  }

  // If the Important Topic is found, send a 200 OK response with the Important Topic data
  res.status(200).send({
    message: translations.importantTopicRetrieved,
    importantTopic,
  });
};
//_________________________________//get  Important Topic by category //_______________________________//
const getAllImportantTopicsByCategory = async (req, res, next) => {
  // Extract necessary important topic information from the request body
  const categoryType = req.body.category.trim();
  const page = parseInt(req.body.page) || 1;
  const limit = parseInt(req.body.limit) || 4;

  // Calculate skip value for pagination
  const skip = (page - 1) * limit;

  // Get total count for pagination info
  const totalCount = await ImportantTopic.countDocuments({
    status: `${translations.active}`,
    category: categoryType,
  });

  // Find important topics in the database that match the specified category with pagination
  const importantTopics = await ImportantTopic.find({
    status: `${translations.active}`,
    category: categoryType,
  })
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  // Calculate pagination info
  const totalPages = Math.ceil(totalCount / limit);
  const hasNextPage = page < totalPages;
  const hasPrevPage = page > 1;

  // If important topics are found, send a success response with pagination info
  res.status(200).send({
    message: `${translations.importantTopicsInCategoryRetrieved} ${categoryType} `,
    importantTopics,
    pagination: {
      currentPage: page,
      totalPages,
      totalCount,
      hasNextPage,
      hasPrevPage,
      limit,
    },
    totalCount, // Keep this for backward compatibility with frontend
  });
};

// ___________________________________________________________________here___________________________________________________
//_________________________________//get  Important Topic by target group and category //_______________________________//
const getAllImportantTopicsByCategoryTargetGroupAndImportantTopicGroup = async (
  req,
  res,
  next
) => {
  // Extract necessary important topic information from the request body
  const targetGroup = req.body.targetGroup.trim().toLowerCase();
  const categoryType = req.body.categoryType.trim().toLowerCase();
  const importantTopicGroup = req.body.importantTopicGroup.trim().toLowerCase();

  // Find target group in the database that match the specified targetGroup
  const foundTargetGroup = await TargetGroup.findOne({
    type: targetGroup,
  });

  // If no target group is found for the specified targetGroup, return a 404 error
  if (!foundTargetGroup) {
    return next(new AppError(`Target group ${targetGroup} is not found`, 404));
  }

  const foundImportantTopicGroups = await ImportantTopicGroup.find({
    category: categoryType,
    name: importantTopicGroup,
  });
  // If no important topics group is found for the specified category type and name , return a 404 error
  if (!foundImportantTopicGroups || foundImportantTopicGroups.length === 0) {
    return next(
      new AppError(
        `No such important topic group   found in category ${categoryType} and name ${importantTopicGroup}`,
        404
      )
    );
  }
  // Array to store results for each ImportantTopicGroup
  let importantTopics = [];

  // Iterate through each ImportantTopicGroup and find related ImportantTopics
  for (const foundImportantTopicGroup of foundImportantTopicGroups) {
    const topics = await ImportantTopic.find({
      targetGroupType: foundTargetGroup._id,
      importantTopicGroupType: foundImportantTopicGroup._id,
    });
    importantTopics = importantTopics.concat(topics);
  }

  // If no important topics group is found for the specified category type, return a 404 error
  if (!importantTopics || importantTopics.length === 0) {
    return next(
      new AppError(
        `No important topics found in category ${categoryType},important topic group name ${importantTopicGroup}  and target group ${targetGroup}`,
        404
      )
    );
  }

  // If important topics are found, send a success response with a message and the list of events
  res.status(200).send({
    message: `Important topics of category ${categoryType} ,important topic group name ${importantTopicGroup}  and target group ${targetGroup} are found`,
    importantTopics,
  });
};
//_________________________________//get  Important Topics in certain important topics group  //_______________________________//

const getAllImportantTopicsByImportantTopicsGroup = async (req, res, next) => {
  // Extract necessary important topic information from the request body
  const importantTopicsGroup = req.body.importantTopicsGroup
    .trim()
    .toLowerCase();

  // Find important Topics group name in the database that match the specified importantTopicsGroup
  const foundImportantTopicGroup = await ImportantTopicGroup.findOne({
    name: importantTopicsGroup,
  });

  // If no important topic group is found, return a 404 error
  if (!foundImportantTopicGroup) {
    return next(
      new AppError(
        `No important topic group with name ${importantTopicsGroup} found`,
        404
      )
    );
  }

  // Find important topics in the database that match the specified importantTopicGroupType
  const importantTopics = await ImportantTopic.find({
    importantTopicGroupType: foundImportantTopicGroup.id,
  });

  // If no important topics are found, return a 404 error
  if (!importantTopics || importantTopics.length === 0) {
    return next(
      new AppError(
        `No important topics were found in group ${importantTopicsGroup}`,
        404
      )
    );
  }

  // If important topics are found, send a success response with a message and the list of topics
  res.status(200).send({
    message: `Important topics of group ${importantTopicsGroup} are found`,
    importantTopics,
  });
};

// ___________________________________________________________________Admin ___________________________________________________

const createNewImportantTopic = async (req, res, next) => {
  try {
    // Extract basic data from request body
    const { title, description, category } = req.body;
    // console.log("🚀 ~ createNewImportantTopic ~ req.body:", req.body);

    // Extract cover data
    const coverTitle = req.body.cover?.title || req.body["cover[title]"];

    // // Validate required fields
    // const missingFields = [];
    // if (!title) missingFields.push("title");
    // if (!description) missingFields.push("description");
    // if (!category) missingFields.push("category");
    // if (!coverTitle) missingFields.push("cover title");

    // if (missingFields.length > 0) {
    //   return next(
    //     new AppError(
    //       `Missing required fields: ${missingFields.join(", ")}`,
    //       400
    //     )
    //   );
    // }

    // Process target groups
    let targetGroupType = Array.isArray(req.body.targetGroupType)
      ? req.body.targetGroupType
      : [req.body.targetGroupType].filter(Boolean);

    if (!targetGroupType || targetGroupType.length === 0) {
      return next(new AppError("At least one target group is required", 400));
    }

    // Process sections data
    const sections = [];
    if (req.body.sections && Array.isArray(req.body.sections)) {
      req.body.sections.forEach((sectionData, index) => {
        sections.push({
          title: sectionData.title,
          description: sectionData.description,
          order: parseInt(sectionData.order) || index,
          image: {
            title: sectionData.image?.title || "",
          },
          file: {
            title: sectionData.file?.title || "",
          },
          video: {
            title: sectionData.video?.title || "",
            url: sectionData.video?.url || "",
          },
        });
      });
    }

    if (sections.length === 0) {
      return next(new AppError("At least one section is required", 400));
    }

    // Process cover image
    if (!req.files?.["cover[image]"]) {
      return next(new AppError("Cover image is required", 400));
    }
    const coverImage = req.files["cover[image]"];

    // Create all sections
    const createdSections = [];
    for (const [index, sectionData] of sections.entries()) {
      // Get files for this section
      const sectionImageFileKey = `sections[${index}][image][image]`;
      const sectionFileFileKey = `sections[${index}][file][file]`;

      const sectionImage = req.files[sectionImageFileKey];
      const sectionFile = req.files[sectionFileFileKey];

      const section = await SectionLayout.create({
        title: sectionData.title,
        description: sectionData.description,
        image: {
          title: sectionData.image?.title || "",
          url: sectionImage?.path || "",
        },
        file: {
          title: sectionData.file?.title || "",
          url: sectionFile?.path || "",
        },
        video: {
          title: sectionData.video?.title || "",
          url: sectionData.video?.url || "",
        },
        status: `${translations.active}`,
        order: sectionData.order || index,
      });
      createdSections.push(section._id);
    }
  } catch (sectionError) {
    // Cleanup on error
    if (createdSections.length > 0) {
      await SectionLayout.deleteMany({ _id: { $in: createdSections } });
    }
    return next(
      new AppError(`Failed to create section: ${sectionError.message}`, 400)
    );
  }

  // Create the important topic
  const importantTopicData = {
    title,
    description,
    category,
    cover: {
      title: coverTitle,
      image: coverImage.path,
    },
    content: createdSections,
    targetGroupType,
  };

  const createdImportantTopic = await ImportantTopic.create(importantTopicData);

  res.status(201).send({
    message: translations.importantTopicCreated,
    data: {
      importantTopic: createdImportantTopic,
    },
  });
};
//_________________________________//edit Important Topic by Id //_______________________________//

const editImportantTopicInfo = async (req, res, next) => {
  const { id } = req.params;

  try {
    const foundImportantTopic = await ImportantTopic.findById(id).populate(
      "content"
    );
    if (!foundImportantTopic) {
      return next(new AppError(`Important topic ${id} is not found`, 404));
    }

    // Extract basic data
    const { title, description, category } = req.body;
    const coverTitle = req.body["cover[title]"] || req.body.cover?.title;

    // Process target groups
    const targetGroupType = Array.isArray(req.body.targetGroupType)
      ? req.body.targetGroupType
      : [req.body.targetGroupType].filter(Boolean);

    // if (targetGroupType.length === 0) {
    //   return next(new AppError("At least one target group is required", 400));
    // }

    // Use the sections array directly from req.body instead of parsing form fields
    const sections = req.body.sections || [];

    // console.log("🚀 ~ editImportantTopicInfo ~ sections:", sections);
    // if (sections.length === 0) {
    //   return next(new AppError("At least one section is required", 400));
    // }

    // Process cover image
    let coverImagePath = foundImportantTopic.cover.image;
    if (req.files?.["cover[image]"]) {
      coverImagePath = req.files["cover[image]"].path;
    }

    // Update sections
    const updatedSections = [];
    const newSections = [];
    const sectionsToDelete = [];

    try {
      for (const [index, sectionData] of sections.entries()) {
        const sectionImage = req.files[`sections[${index}][image][image]`];
        const sectionFile = req.files[`sections[${index}][file][file]`];

        const sectionUpdateData = {
          title: sectionData.title,
          description: sectionData.description,
          order: parseInt(sectionData.order) || index,
          status: sectionData.status || `${translations.active}`,
        };

        // Handle image
        const existingSection = sectionData.id
          ? foundImportantTopic.content.find(
              (sec) => sec._id.toString() === sectionData.id
            )
          : null;

        // Check if image should be included
        const hasImageData =
          sectionData.image &&
          (sectionData.image.title ||
            sectionData.image.existingImageUrl ||
            sectionImage);

        if (hasImageData) {
          sectionUpdateData.image = {
            title: sectionData.image?.title || "",
            url: existingSection?.image?.url || "",
          };

          if (sectionImage) {
            sectionUpdateData.image.url = sectionImage.path;
          } else if (sectionData.image?.existingImageUrl) {
            sectionUpdateData.image.url = sectionData.image.existingImageUrl;
          }
        } else {
          // Explicitly set image to empty/null if no image data
          sectionUpdateData.image = {
            title: "",
            url: "",
          };
        }

        // Handle file
        const hasFileData =
          sectionData.file &&
          (sectionData.file.title ||
            sectionData.file.existingFileUrl ||
            sectionFile);

        if (hasFileData) {
          sectionUpdateData.file = {
            title: sectionData.file?.title || "",
            url: existingSection?.file?.url || "",
          };

          if (sectionFile) {
            sectionUpdateData.file.url = sectionFile.path;
          } else if (sectionData.file?.existingFileUrl) {
            sectionUpdateData.file.url = sectionData.file.existingFileUrl;
          }
        } else {
          // Explicitly set file to empty/null if no file data
          sectionUpdateData.file = {
            title: "",
            url: "",
          };
        }

        // Handle video
        const hasVideoData =
          sectionData.video &&
          (sectionData.video.title || sectionData.video.url);

        if (hasVideoData) {
          sectionUpdateData.video = {
            title: sectionData.video?.title || "",
            url: sectionData.video?.url || "",
          };
        } else {
          // Explicitly set video to empty/null if no video data
          sectionUpdateData.video = {
            title: "",
            url: "",
          };
        }

        if (sectionData.id) {
          const updatedSection = await SectionLayout.findByIdAndUpdate(
            sectionData.id,
            sectionUpdateData,
            { new: true }
          );
          updatedSections.push(updatedSection._id);
        } else {
          const newSection = await SectionLayout.create(sectionUpdateData);
          newSections.push(newSection._id);
        }
      }

      // Handle deleted sections
      foundImportantTopic.content.forEach((existingSection) => {
        if (
          !sections.some((sec) => sec.id === existingSection._id.toString())
        ) {
          sectionsToDelete.push(existingSection._id);
        }
      });

      if (sectionsToDelete.length > 0) {
        await SectionLayout.deleteMany({ _id: { $in: sectionsToDelete } });
      }
    } catch (sectionError) {
      if (newSections.length > 0) {
        await SectionLayout.deleteMany({ _id: { $in: newSections } });
      }
      return next(
        new AppError(`Failed to update sections: ${sectionError.message}`, 400)
      );
    }

    // Update the important topic
    const updatedImportantTopic = await ImportantTopic.findByIdAndUpdate(
      id,
      {
        title,
        description,
        category,
        cover: {
          title: coverTitle,
          image: coverImagePath,
        },
        targetGroupType,
        content: [...updatedSections, ...newSections],
      },
      { new: true }
    ).populate("content");

    // console.log(
    //   "🚀 ~ editImportantTopicInfo ~ updatedImportantTopic_content:",
    //   updatedImportantTopic.content
    // );
    res.status(200).send({
      message: translations.importantTopicUpdated,
      data: {
        importantTopic: updatedImportantTopic,
      },
    });
  } catch (error) {
    console.error("Controller error:", error);
    next(
      new AppError(`Failed to update important topic: ${error.message}`, 500)
    );
  }
};

const toggleImportantTopicStatusById = async (req, res, next) => {
  const { id } = req.params;

  // Find the importantTopic by ID
  const importantTopic = await ImportantTopic.findById(id);
  // console.log(importantTopic);

  // Check if the importantTopic exists
  if (!importantTopic) {
    return next(
      new AppError(`${translations.importantTopicNotFound} ${id}`, 404)
    );
  }

  // Toggle the status based on the current value
  const newStatus =
    importantTopic.status === translations.active
      ? translations.deactive
      : `${translations.active}`;

  // Update the status
  importantTopic.status = newStatus;
  await importantTopic.save();
  // console.log(newStatus);

  // Respond with the updated importantTopic
  res.status(200).json({
    message: translations.statusToggledSucessfully, // Make sure this key exists in your translations
    importantTopic,
  });
};

// Export the functions to make it accessible to other parts of the application
module.exports = {
  getAllImportantTopics,
  getAllPossibleSCategories,
  getAllPossiblesStatuses,
  getImportantTopicById,
  getAllImportantTopicsByCategory,
  getAllImportantTopicsByCategoryTargetGroupAndImportantTopicGroup,
  getAllImportantTopicsByImportantTopicsGroup,
  createNewImportantTopic,
  editImportantTopicInfo,
  toggleImportantTopicStatusById,
};
