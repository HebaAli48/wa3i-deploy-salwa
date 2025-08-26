const Joi = require("joi");
const AppError = require("../AppError");
const { targetGroupsValues } = require("../targetGroupsValues");

const importantTopicSchema = Joi.object({
  category: Joi.string().valid("risks", "safetySkills", "support").required(),
  description: Joi.string().min(8).required(),
  name: Joi.string().min(3).required(),
});

const validateImportantTopic = (req, res, next) => {
  // console.log(req.body);
  const { description } = req.body;
  const category = req.body.category.trim().toLowerCase();
  const name = req.body.name.trim().toLowerCase();
  // console.log("in valid");
  const { error } = importantTopicSchema.validate({
    category,
    description,
    name,
  });

  if (error) {
    // console.log(error);
    return next(new AppError(error.message, 400, error.details));
  }

  next();
};

const importantTopicEditInfoSchema = Joi.object({
  category: Joi.string().valid("risks", "safetySkills", "support"),

  description: Joi.string().min(8),
  name: Joi.string().min(3),
});

const validateEditImportantTopicInfo = (req, res, next) => {
  // console.log(req.body);
  const { description } = req.body;
  const category = req.body.category.trim().toLowerCase();
  const name = req.body.name.trim().toLowerCase();
  // console.log("in valid");
  const { error } = importantTopicEditInfoSchema.validate({
    category,
    description,
    name,
  });

  if (error) {
    // console.log(error);
    return next(new AppError(error.message, 400, error.details));
  }

  next();
};

module.exports = { validateImportantTopic, validateEditImportantTopicInfo };
