const Joi = require("joi");
const AppError = require("../AppError");
const { targetGroupsValues } = require("../targetGroupsValues");
const YouTubeURLRegex =
  /^(https?:\/\/)?(www\.)?(youtube\.com\/(watch\?v=|embed\/|v\/|playlist\?list=)([^&\n\s]+)|youtu\.be\/([^\n\s]+))/;

const guidelineSchema = Joi.object({
  title: Joi.string().min(3).required(),
  description: Joi.string().min(3).required(),
  targetGroupType: Joi.string().required(),
  videoLink: Joi.string().pattern(YouTubeURLRegex).required(),
});

const validateGuideline = (req, res, next) => {
  const { title, description, targetGroupType, videoLink } = req.body;
  // console.log("in valid");
  const { error } = guidelineSchema.validate({
    title,
    description,
    targetGroupType,
    videoLink,
  });

  if (error) {
    // console.log(error);
    return next(new AppError(error.message, 400, error.details));
  }

  next();
};
const guidelineEditSchema = Joi.object({
  title: Joi.string().min(3),
  description: Joi.string().min(3),
  targetGroupType: Joi.string(),
  videoLink: Joi.string().pattern(YouTubeURLRegex).required(),
});

const validateEditGuideline = (req, res, next) => {
  const { title, description, targetGroupType, videoLink } = req.body;
  // console.log("in valid");
  const { error } = guidelineEditSchema.validate({
    title,
    description,
    targetGroupType,
    videoLink,
  });

  if (error) {
    // console.log(error);
    return next(new AppError(error.message, 400, error.details));
  }

  next();
};
module.exports = { validateGuideline, validateEditGuideline };
