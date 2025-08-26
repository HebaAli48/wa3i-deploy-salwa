const Event = require("../models/Event");
const TargetGroup = require("../models/TargetGroup");
const AppError = require("../utils/AppError");
const multer = require("multer");
const fs = require("fs");
const path = require("path");
const {
  deleteFile,
  renameOrRemoveFile,
  cleanSpecialCharFromString,
} = require("../utils/commonUsedFunctions");
const { translations } = require("../utils/localization");

//_________________________________//get all events//____________________________//

const getAllEvents = async (req, res, next) => {
  const events = await Event.find().sort({ createdAt: -1 });
  res.status(200).send({ message: `Events are sucessfully get`, events });
};
//_________________________________//get all events//____________________________//

const getAllPaginatedFilteredEvents = async (req, res, next) => {
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 10));
  const search = req.query.search?.trim() || "";
  const category = req.query.category?.trim() || "";
  const status = req.query.status?.trim() || "";
  const query = {};

  if (search) {
    query.$or = [
      { title: { $regex: search, $options: "i" } },
      { description: { $regex: search, $options: "i" } },
    ];
  }

  if (category) query.category = category;
  if (status) query.status = status;

  const [events, totalCount] = await Promise.all([
    Event.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(limit)
      .lean(),
    Event.countDocuments(query),
  ]);

  const totalPages = Math.ceil(totalCount / limit);
  const currentPage = totalCount > 0 ? Math.min(page, totalPages) : 1;

  res.status(200).send({
    message: translations.eventssRetrieved,
    data: {
      events,
      totalCount,
      currentPage,
      totalPages,
      hasNextPage: currentPage < totalPages,
      hasPrevPage: currentPage > 1,
      limit,
    },
  });
};
//_________________________________//get all events posibble category//____________________________//

const getAllEventPossibleCategories = async (req, res, next) => {
  const categoryEnum = Event.schema.path("category").enumValues.sort();

  res.status(200).send({
    message: translations.categoriesRetrieved,
    categories: categoryEnum,
  });
};
//_________________________________//get all statuses  //_______________________________//

const getAllPossiblesStatuses = async (req, res, next) => {
  const statusenum = Event.schema.path("status").enumValues.sort();
  res.status(200).send({
    message: translations.statusesRetrieved,
    statuses: statusenum,
  });
};
//_________________________________//get all events//____________________________//

const getAllEventsAccordingToStatus = async (req, res, next) => {
  try {
    // Extract array of statuses from the request body
    const { statuses } = req.body;
    // console.log("🚀 ~ getAllEventsAccordingToStatus ~ statuses:", statuses);

    if (!Array.isArray(statuses) || statuses.length === 0) {
      return next(new AppError("Please provide an array of statuses.", 400));
    }

    // Find events in the database that match any of the provided statuses
    const events = await Event.find({
      status: { $in: statuses },
    }).sort({ createdAt: -1 });
    // console.log("🚀 ~ getAllEventsAccordingToStatus ~ events:", events.length);

    // If events are found, send a success response
    res.status(200).send({
      message: `Events for provided statuses retrieved successfully`,
      events,
    });
  } catch (error) {
    next(error);
  }
};

//_________________________________//get all events by target group//____________________________//
const getAllEventsDatesInEachTargetGroup = async (req, res, next) => {
  try {
    const query = {};

    // Fetch filtered events with populated target groups
    const events = await Event.find(query)
      .populate("targetGroups", "type")
      .sort({ createdAt: -1 });

    const groupedEvents = {};

    events.forEach((event) => {
      event.targetGroups?.forEach((targetGroup) => {
        const groupType = targetGroup.type;

        if (!groupedEvents[groupType]) {
          groupedEvents[groupType] = [];
        }

        groupedEvents[groupType].push({
          _id: event._id,
          title: event.title,
          description: event.description,
          targetGroupType: event.targetGroupType,
          category: event.category,
          eventImages: event.eventImages,
          status: event.status,
          highlight: event.highlight,
          registerStart_at: event.registerStart_at,
          registerEnd_at: event.registerEnd_at,
          eventStart_at: event.eventStart_at,
          eventEnd_at: event.eventEnd_at,
          createdAt: event.createdAt,
          updatedAt: event.updatedAt,
        });
      });
    });

    const result = {};
    Object.keys(groupedEvents).forEach((type) => {
      result[`${type}TargetGroups`] = groupedEvents[type];
    });

    res.status(200).json({
      message: "Events successfully retrieved",
      ...result,
    });
  } catch (error) {
    console.error("Error fetching events:", error);
    next(new AppError("Failed to retrieve events", 500));
  }
};

//_________________________________//get event By Id//____________________________//

const getEventById = async (req, res, next) => {
  // Extract event ID from request parameters
  const { id } = req.params;
  //find the required event by id
  const event = await Event.findById(id);
  // If event not found, return 404 error
  if (!event) {
    return next(new AppError(`Event ${id} is not found`, 404));
  }
  // if event found
  // Send a success response with the found event data
  res
    .status(200)
    .send({ message: `Event ${id} is successfully retrieved`, event });
};
//_________________________________//get event by category type//___________________________________________//

const getEventsByCategoryType = async (req, res, next) => {
  // Extract necessary event information from the request body
  const { categoryType } = req.body;

  // Find events in the database that match the specified category type
  const events = await Event.find({
    category: categoryType,
  }).sort({ createdAt: -1 });

  // If no events are found for the specified category type, return a 404 error
  if (!events || events.length === 0) {
    return next(
      new AppError(`No Events Found in category ${categoryType}`, 404)
    );
  }

  // If events are found, send a success response with a message and the list of events
  res.status(200).send({
    message: `Events of ${categoryType} are successfully found`,
    events,
  });
};
//_________________________________//get latest events//___________________________________________//

const getLatestEvents = async (req, res, next) => {
  // Find latest events in the database that match the specified category type
  const events = await Event.find().sort({ createdAt: -1 }).limit(3);

  // If no events are found for the specified category type, return a 404 error
  if (!events || events.length === 0) {
    return next(new AppError(`No Events are Found `, 404));
  }
  // console.log(events.length);

  // If events are found, send a success response with a message and the list of events
  res.status(200).send({
    message: `Latest Three events  are successfully retrieved`,
    events,
  });
};
//_________________________________//add new event //____________________________//
//1) Extract necessary event information from the request body
//2) create event.
//3) if any error happen during creation , delete all event uploaded images.

const createNewEvent = async (req, res, next) => {
  let imagePaths = []; // Initialize as empty array
  try {
    console.log("Files received:", req.files ? req.files.length : 0);
    console.log("Request body:", req.body);

    // Extract necessary event information from the request body
    const {
      title,
      description,
      eventAddress,
      addressGovId,
      category,
      status,
      targetGroupType,
      registerStart_at,
      registerEnd_at,
      eventStart_at,
      eventEnd_at,
      coverIndex = 0, // Default to first image
      isHighlighted,
      highlightedTargetGroups,
    } = req.body;
    console.log("🚀 ~ createNewEvent ~ targetGroupType:", targetGroupType);

    // Check if event uploaded images exist
    if (!req.files || req.files.length === 0) {
      return next(new AppError("Event images are required", 400));
    }

    console.log("Files found, processing...");

    // Construct an array of image paths
    imagePaths = req.files.map((file) =>
      path.join("uploads", "events", `${category}`, file.filename)
    );

    console.log("Image paths:", imagePaths);

    // Convert coverIndex to number and ensure it's within bounds
    const coverIndexNum = parseInt(coverIndex, 10) || 0;
    const validCoverIndex = Math.max(
      0,
      Math.min(coverIndexNum, imagePaths.length - 1)
    );

    // Filter out the cover image to get all other event images
    const allEventImages = imagePaths.filter(
      (imagePath, index) => index !== validCoverIndex
    );

    // Prepare highlight data
    const highlightData = {
      isHighlighted: isHighlighted === "true" || isHighlighted === true,
      targetGroups: highlightedTargetGroups || [],
    };

    // Create a new event with the provided information and image paths
    let createdEvent = await Event.create({
      title,
      description,
      eventAddress,
      addressGovId,
      category,
      status,
      targetGroupType: Array.isArray(targetGroupType)
        ? targetGroupType
        : [targetGroupType],
      registerStart_at,
      registerEnd_at,
      eventStart_at,
      eventEnd_at,
      eventImages: allEventImages, // All images except the cover
      coverImage: imagePaths[validCoverIndex], // Use specified cover image
      highlight: highlightData,
    });

    console.log("Event created successfully:", createdEvent._id);

    // Send a success response indicating event creation
    res
      .status(201)
      .send({ message: `Event created successfully!`, createdEvent });
  } catch (error) {
    console.log("Error in createNewEvent:", error);

    // Clean up uploaded files if there was an error
    if (imagePaths && imagePaths.length > 0) {
      imagePaths.forEach((imagePath) => {
        try {
          deleteFile(imagePath);
        } catch (deleteError) {
          console.error("Error deleting file:", deleteError);
        }
      });
    }

    const errorMsg = error.message || "Error in event creation";
    return next(new AppError(errorMsg, 400));
  }
};
//_________________________________//Edit event Information//___________________________________________//
//1) find the event
//2) check if entered category changed , if no make updates normarlly
//3) if yes rename the new images with the entered category
//    and move it to the entered category folder , then update event.

const editEventInfo = async (req, res, next) => {
  try {
    const { id } = req.params;
    const foundEvent = await Event.findById(id);

    if (!foundEvent) {
      return next(new AppError(`Event ${id} is not found`, 404));
    }

    const {
      title,
      description,
      category,
      targetGroupType,
      registerStart_at,
      registerEnd_at,
      eventStart_at,
      eventEnd_at,
      isHighlighted,
      highlightedTargetGroups,
    } = req.body;

    let newUpdatedPaths = [];
    let { eventImages } = foundEvent;

    // Handle category change and image movement
    if (foundEvent.category !== category) {
      for (const file of eventImages) {
        const newFile = file.replaceAll(
          `${foundEvent.category}`,
          `${category}`
        );

        const destDir = path.dirname(newFile);
        if (!fs.existsSync(destDir)) {
          fs.mkdirSync(destDir, { recursive: true });
        }

        newUpdatedPaths.push(newFile);
        renameOrRemoveFile(file, newFile);
      }

      eventImages = [...newUpdatedPaths];
    }

    // Prepare highlight data
    const highlightData = isHighlighted
      ? {
          isHighlighted: true,
          targetGroups: highlightedTargetGroups || [],
        }
      : {
          isHighlighted: false,
          targetGroups: [],
        };

    // Update event
    const updatedEvent = await Event.findByIdAndUpdate(
      id,
      {
        title,
        description,
        category,
        eventImages,
        targetGroupType,
        registerStart_at,
        registerEnd_at,
        eventStart_at,
        eventEnd_at,
        highlight: highlightData,
      },
      { new: true }
    );

    if (!updatedEvent) {
      return next(new AppError("Event Not Found", 404));
    }

    res.status(200).send({
      message: "Event has been updated successfully",
      updatedEvent,
    });
  } catch (error) {
    next(new AppError("Error updating event", 500, error));
  }
};

//_________________________________//Add images to cetain  event //___________________________________________//
//1) find the event
//2) upload images with the old images
//3) update the event

const AddToEventImages = async (req, res, next) => {
  try {
    const { id } = req.params;
    const foundEvent = await Event.findById(id);

    if (!foundEvent) {
      return next(new AppError(`Event ${id} is not found`, 404));
    }

    const { category } = foundEvent;

    // Configure multer for this specific operation
    const storage = multer.diskStorage({
      destination: function (req, file, cb) {
        const eventImagePath = path.join(
          __dirname,
          "..",
          "uploads",
          "events",
          category
        );
        fs.mkdirSync(eventImagePath, { recursive: true });
        cb(null, eventImagePath);
      },
      filename: function (req, file, cb) {
        const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
        cb(
          null,
          category + "-" + uniqueSuffix + path.extname(file.originalname)
        );
      },
    });

    const upload = multer({
      storage: storage,
      limits: { fileSize: 15000000 },
      fileFilter: function (req, file, cb) {
        const allowedImageTypes = /jpeg|jpg|png|gif/;
        const isImage = allowedImageTypes.test(
          path.extname(file.originalname).toLowerCase()
        );

        if (!isImage) {
          return cb(new AppError("Only image files are allowed!", 400), false);
        }
        cb(null, true);
      },
    }).array("images", 10); // Limit to 10 files

    upload(req, res, async (err) => {
      if (err) {
        return next(new AppError("Error uploading files", 500));
      }

      if (!req.files || req.files.length === 0) {
        return next(new AppError("No images uploaded", 400));
      }

      try {
        const imagePaths = req.files.map((file) =>
          path.join(
            __dirname,
            "..",
            "uploads",
            "events",
            category,
            file.filename
          )
        );

        // Add new images to event
        foundEvent.eventImages.push(...imagePaths);
        const updatedEvent = await foundEvent.save();

        res.status(200).send({
          message: "Event images have been added successfully",
          updatedEvent,
        });
      } catch (saveError) {
        // Clean up uploaded files if save fails
        req.files.forEach((file) => {
          fs.unlinkSync(
            path.join(
              __dirname,
              "..",
              "uploads",
              "events",
              category,
              file.filename
            )
          );
        });
        next(new AppError("Error saving event images", 500, saveError));
      }
    });
  } catch (error) {
    next(new AppError("Error in image addition", 500, error));
  }
};

//_________________________________//delete image to certain event //___________________________________________//
//1) Extract event Image Path from request body
//2) find the event
//3) delete the event Image path from found event

const deleteFromEventImages = async (req, res, next) => {
  try {
    const { id } = req.params;
    console.log("🚀 ~ deleteFromEventImages ~ req.params:", req.params);
    const { imagePaths, newCoverIndex } = req.body; // Expecting array of paths and optional new cover index

    console.log("🚀 ~ deleteFromEventImages ~ imagePaths:", imagePaths);
    if (!imagePaths || !Array.isArray(imagePaths) || imagePaths.length === 0) {
      return next(new AppError("No image paths provided", 400));
    }

    const foundEvent = await Event.findById(id);
    if (!foundEvent) {
      return next(new AppError(`Event ${id} is not found`, 404));
    }

    // Check if cover image is being deleted by comparing the actual path
    const isDeletingCoverImage =
      foundEvent.coverImage &&
      imagePaths.some((path) => path === foundEvent.coverImage);
    console.log(
      "🚀 ~ deleteFromEventImages ~ path === foundEvent.coverImage:",
      imagePaths[0] === foundEvent.coverImage
    );

    // Remove images from event
    const originalLength = foundEvent.eventImages.length;
    console.log("🚀 ~ deleteFromEventImages ~ originalLength:", originalLength);
    console.log(
      "🚀 ~ deleteFromEventImages ~ foundEvent.eventImages:",
      foundEvent.eventImages
    );

    // Filter out the images to be deleted from eventImages
    foundEvent.eventImages = foundEvent.eventImages.filter(
      (eventImagePath) => !imagePaths.includes(eventImagePath)
    );

    if (
      foundEvent.eventImages.length === originalLength &&
      isDeletingCoverImage === false
    ) {
      return next(
        new AppError("None of the provided images were found in the event", 400)
      );
    }

    // Handle cover image deletion and replacement
    if (isDeletingCoverImage) {
      // Remove the cover image from the coverImage field
      foundEvent.coverImage = undefined;

      // Set a new cover image if there are remaining images
      if (foundEvent.eventImages.length > 0) {
        // Set new cover image based on provided index or default to first image
        if (
          newCoverIndex !== undefined &&
          newCoverIndex >= 0 &&
          newCoverIndex < foundEvent.eventImages.length
        ) {
          foundEvent.coverImage = foundEvent.eventImages[newCoverIndex];
        } else {
          // Default to first image if no valid index provided
          foundEvent.coverImage = foundEvent.eventImages[0];
        }
      }
    }

    const updatedEvent = await foundEvent.save();
    console.log("🚀 ~ deleteFromEventImages ~ updatedEvent:", updatedEvent);

    // Delete files from filesystem
    imagePaths.forEach((imagePath) => {
      deleteFile(imagePath);
    });

    res.status(200).send({
      message: "Images have been deleted successfully",
      updatedEvent,
      // isCoverImageDeleted: isDeletingCoverImage,
      // newCoverImage: foundEvent.coverImage,
    });
  } catch (error) {
    next(new AppError("Error deleting images", 500, error));
  }
};

//_________________________________//delete event //___________________________________________//
//1) find the event
//2) delete event with its associated files
const deleteEventById = async (req, res, next) => {
  // Extract event ID from request parameters

  const { id } = req.params;

  // find event an delete it
  const deletedEvent = await Event.findByIdAndDelete(id);

  if (!deletedEvent) {
    return next(new AppError(`Event ${id} not found`, 404));
  }
  // Perform file deletion for event-related files
  deletedEvent.eventImages.forEach((imagePath) => {
    // Remove files from the file system
    deleteFile(imagePath);

    // fs.unlink(imagePath, (err) => {
    //   if (err) {
    //     // Handle errors if unable to delete the file
    //     return next(
    //       new AppError(
    //         `Error deleting file ${imagePath} the error is ${err}`,
    //         500
    //       )
    //     );
    //   }
    //   console.log(`File ${imagePath} deleted successfully`);
    // });
  });
  // Send a success response with the deleted event data

  res.status(200).send({
    message: "Event and associated files have been deleted successfully",
    deletedEvent,
  });
};

//_________________________________// User can Register in an event//___________________________________________//
//1)get the user id from user in request
//2)find the event
//3)push user id in the registeredUsersIds in event

const eventRegister = async (req, res, next) => {
  // Extract user ID from the request object
  const userId = req.user.id;
  console.log("🚀 ~ eventRegister ~ userId:", userId);

  // Extract event ID from the request parameters
  const { id } = req.params;

  // Find the event in the database using the event ID
  const event = await Event.findById(id);

  // If the event is not found, return a 404 error
  if (!event) {
    return next(new AppError(`Event ${id} is not found`, 404));
  }

  // Extract the array of registered users' IDs from the event
  const { registeredUsersIds } = event;

  // Check if the user is already registered for the event
  if (registeredUsersIds.includes(userId)) {
    return next(new AppError(`You are already registered in this event`, 400));
  }

  // Update the event document in the database to include the user in the 'registeredUsersIds' array
  const updatedEvent = await Event.findByIdAndUpdate(
    id,
    {
      registeredUsersIds: [...registeredUsersIds, userId],
    }, // Update user fields
    { new: true } // Return the updated document
  );

  // If the event is not updated, return a 404 error
  if (!updatedEvent) {
    return next(new AppError("Event Not Found", 404));
  }

  // Send a success response with a message and the updated event data
  res.status(200).send({
    message: `User ${req.user.firstName} registered successfully in event ${id}`,
    updatedEvent,
  });
};

//_________________________________// User can Register in an event//___________________________________________//
//1)get the user id from user in request.
//2)find the event.
//3)check the registeredUsersIds in event contain the logged in user or not.

const checkUserEventRegister = async (req, res, next) => {
  // Extract user ID from the request object
  const userId = req.user.id;

  // Extract event ID from the request parameters
  const { id } = req.params;

  // Find the event in the database using the event ID
  const event = await Event.findById(id);

  // If the event is not found, return a 404 error
  if (!event) {
    return next(new AppError(`Event ${id} is not found`, 404));
  }

  // Extract the array of registered users' IDs from the event
  const { registeredUsersIds } = event;

  // Check if the user is already registered for the event
  if (registeredUsersIds.includes(userId)) {
    return next(new AppError(`You are already registered in this event`, 400));
  }

  // If the user is not registered for the event, send a success response with a message
  res.status(200).send({
    message: `User ${req.user.firstName} didn't register in event ${id}`,
  });
};
//_________________________________// get events of the specific user //___________________________________________//

const getAllRegisterUsersInCertainEvent = async (req, res, next) => {
  try {
    const { id } = req.params; // This is the user ID

    // Find all events where the user ID exists in registeredUsersIds array
    const events = await Event.find({
      registeredUsersIds: { $in: [id] },
    });

    res.status(200).send({
      message: `All registered events for the user are retrieved successfully.`,
      events,
    });
  } catch (error) {
    next(error); // Use next to pass errors to the global error handler
  }
};

// exports
module.exports = {
  getAllEvents,
  getAllPaginatedFilteredEvents,
  getAllEventPossibleCategories,
  getAllPossiblesStatuses,
  getAllEventsAccordingToStatus,
  getAllEventsDatesInEachTargetGroup,
  getEventById,
  getEventsByCategoryType,
  getLatestEvents,
  createNewEvent,
  editEventInfo,
  deleteEventById,
  AddToEventImages,
  deleteFromEventImages,
  eventRegister,
  checkUserEventRegister,
  getAllRegisterUsersInCertainEvent,
};
