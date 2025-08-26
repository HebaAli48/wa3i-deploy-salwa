const Joi = require("joi");
const AppError = require("../AppError");
const { categoryValues } = require("../categoryValues");
const TargetGroup = require("../../models/TargetGroup");
const {
  deleteFile,
  cleanSpecialCharFromString,
} = require("../commonUsedFunctions");
const path = require("path");

// Helper function to delete uploaded files on validation errors
const cleanupUploads = (req, folderName) => {
  req.files.forEach((file) => {
    try {
      const filePath = path.join(
        __dirname,
        "../../../",
        "uploads",
        folderName,
        `${req.body.category}`,
        file.filename
      );
      deleteFile(filePath); // Ensure deleteFile handles errors appropriately
    } catch (err) {
      console.error(`Error deleting file ${file.filename}:`, err);
    }
  });
};
const eventSchema = Joi.object({
  title: Joi.string().min(4).required(),
  description: Joi.string().min(8).required(),
  eventAddress: Joi.string().min(3).required(),
  addressGovId: Joi.string(),
  category: Joi.string()
    .valid(...categoryValues)
    .required(),
  targetGroupType: Joi.array().required(),
  registerStart_at: Joi.date()
    // .min("now") // Ensures registerStart_at is not before the current date and time
    .required(),
  registerEnd_at: Joi.date()

    .greater(Joi.ref("registerStart_at"))
    .required(),
  eventStart_at: Joi.date().greater(Joi.ref("registerEnd_at")).required(),
  eventEnd_at: Joi.date().greater(Joi.ref("eventStart_at")).required(),
  status: Joi.string().valid(
    "soon",
    "registering",
    "upcoming",
    "on going",
    "finished"
  ),
});

const validateEvent = async (req, res, next) => {
  const {
    title,
    description,
    eventAddress,
    addressGovId,
    category,
    registerStart_at,
    registerEnd_at,
    eventStart_at,
    eventEnd_at,
  } = req.body;

  // Handle targetGroupType properly - it might be a string or array
  let targetGroupType = req.body.targetGroupType;

  // Convert to array if it's a string
  if (targetGroupType && typeof targetGroupType === "string") {
    targetGroupType = [targetGroupType];
  }

  const { error } = eventSchema.validate({
    title,
    description,
    eventAddress,
    addressGovId,
    category,
    targetGroupType, // Use the processed array
    registerStart_at,
    registerEnd_at,
    eventStart_at,
    eventEnd_at,
  });

  if (error) {
    cleanupUploads(req, "events");
    return next(new AppError(error.message, 400, error.details));
  }

  // Store the processed array back in req.body for later use
  req.body.targetGroupType = targetGroupType;

  next();
};

// const Joi = require("joi");
const eventEditSchema = Joi.object({
  title: Joi.string().min(4).max(200).required().messages({
    "string.min": "Title must be at least 4 characters long",
    "string.max": "Title must be less than 200 characters",
    "any.required": "Title is required",
  }),

  description: Joi.string().min(8).max(2000).required().messages({
    "string.min": "Description must be at least 8 characters long",
    "string.max": "Description must be less than 2000 characters",
    "any.required": "Description is required",
  }),

  eventAddress: Joi.string().min(3).max(300).required().messages({
    "string.min": "Event address must be at least 3 characters long",
    "string.max": "Event address must be less than 300 characters",
    "any.required": "Event address is required",
  }),

  addressGovId: Joi.string()
    .pattern(/^[0-9a-fA-F]{24}$/)
    .optional()
    .messages({
      "string.pattern.base": "Invalid governorate ID format",
    }),

  category: Joi.string()

    .valid(...categoryValues)

    .required()
    .messages({
      "any.only": "Invalid category selected",
      "any.required": "Category is required",
    }),

  targetGroupType: Joi.array().required(),

  registerStart_at: Joi.string().required().messages({
    "any.required": "Registration start date is required",
  }),

  registerEnd_at: Joi.string().required().messages({
    "any.required": "Registration end date is required",
  }),

  eventStart_at: Joi.string().required().messages({
    "any.required": "Event start date is required",
  }),

  eventEnd_at: Joi.string().required().messages({
    "any.required": "Event end date is required",
  }),

  coverIndex: Joi.number().integer().min(0).optional().default(0).messages({
    "number.base": "Cover index must be a number",
    "number.integer": "Cover index must be an integer",
    "number.min": "Cover index must be 0 or greater",
  }),

  isHighlighted: Joi.alternatives()
    .try(Joi.boolean(), Joi.string().valid("true", "false"))
    .optional()
    .default(false),

  highlightedTargetGroups: Joi.alternatives()
    .try(
      Joi.array().items(Joi.string().pattern(/^[0-9a-fA-F]{24}$/)),
      Joi.string().pattern(/^[0-9a-fA-F]{24}$/)
    )
    .optional()
    .messages({
      "alternatives.match": "Invalid highlighted target group format",
    }),

  removedImages: Joi.alternatives()
    .try(Joi.array().items(Joi.string()), Joi.string())
    .optional()
    .messages({
      "alternatives.match": "Invalid removed images format",
    }),
});

// Validation schema for editing events
const validateEventEdit = async (req, res, next) => {
  const {
    title,
    description,
    eventAddress,
    addressGovId,
    category,
    registerStart_at,
    registerEnd_at,
    eventStart_at,
    eventEnd_at,
  } = req.body;

  // Handle targetGroupType properly - it might be a string or array
  let targetGroupType = req.body.targetGroupType;

  // Convert to array if it's a string
  if (targetGroupType && typeof targetGroupType === "string") {
    targetGroupType = [targetGroupType];
  }

  const { error } = eventEditSchema.validate({
    title,
    description,
    eventAddress,
    addressGovId,
    category,
    targetGroupType, // Use the processed array
    registerStart_at,
    registerEnd_at,
    eventStart_at,
    eventEnd_at,
  });

  if (error) {
    cleanupUploads(req, "events");
    return next(new AppError(error.message, 400, error.details));
  }

  // Store the processed array back in req.body for later use
  req.body.targetGroupType = targetGroupType;

  next();
};

module.exports = { validateEvent, validateEventEdit };
