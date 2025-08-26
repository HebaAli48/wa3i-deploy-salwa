const Joi = require("joi");
const AppError = require("../AppError");
const { targetGroupsValues } = require("../targetGroupsValues");

const YouTubeURLRegex =
  /^(https?:\/\/)?(www\.)?(youtube\.com\/(watch\?v=|embed\/|v\/|playlist\?list=)([^&\n\s]+)|youtu\.be\/([^\n\s]+))/;
const ResearchSchema = Joi.object({
  title: Joi.string().min(3).required(),
  description: Joi.string().min(3).required(),
  targetGroupType: Joi.string().required(),
  videoLink: Joi.string().pattern(YouTubeURLRegex).required(),
});

const validateResearch = (req, res, next) => {
  const { title, description, targetGroupType, videoLink } = req.body;
  // console.log("in valid");
  const { error } = ResearchSchema.validate({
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
const ResearchEditSchema = Joi.object({
  title: Joi.string().min(3),
  description: Joi.string().min(3),
  targetGroupType: Joi.string(),
  videoLink: Joi.string().pattern(YouTubeURLRegex).required(),
});

const validateEditResearch = (req, res, next) => {
  const { title, description, targetGroupType, videoLink } = req.body;
  // console.log("in valid");
  const { error } = ResearchEditSchema.validate({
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
module.exports = { validateResearch, validateEditResearch };
