const Joi = require("joi");
const AppError = require("../AppError");

const safetyGuideSchema = Joi.object({
  name: Joi.string().min(3).required(),
  description: Joi.string().min(3).required(),
  definationTopic: Joi.string().min(3).required(),
  title: Joi.string().min(3).required(),
  titleTopic: Joi.string().min(3).required(),
  type: Joi.string().min(3).required(),
});

const validateSafetyGuide = (req, res, next) => {
  const { name, description, definationTopic, title, titleTopic, type } =
    req.body;
  // console.log("in valid");
  const { error } = safetyGuideSchema.validate({
    name,
    description,
    definationTopic,
    title,
    titleTopic,
    type,
  });

  if (error) {
    // console.log(error);
    return next(new AppError(error.message, 400, error.details));
  }

  next();
};

const safetyGuideEditSchema = Joi.object({
  name: Joi.string().min(3),
  description: Joi.string().min(3),
  definationTopic: Joi.string().min(3),
  title: Joi.string().min(3),
  titleTopic: Joi.string().min(3),
  type: Joi.string().min(3),
});

const validateEditSafetyGuide = (req, res, next) => {
  const { name, description, definationTopic, title, titleTopic } = req.body;
  const type = req.body.type.trim().toLowerCase();

  // console.log("in valid");
  const { error } = safetyGuideEditSchema.validate({
    name,
    description,
    definationTopic,
    title,
    titleTopic,
    type,
  });

  if (error) {
    // console.log(error);
    return next(new AppError(error.message, 400, error.details));
  }

  next();
};

module.exports = { validateSafetyGuide, validateEditSafetyGuide };
