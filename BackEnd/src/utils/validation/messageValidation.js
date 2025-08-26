const Joi = require("joi");
const AppError = require("../AppError");
const User = require("../../models/User");
const jwt = require("jsonwebtoken");

const messageSchema = Joi.object({
  userId: Joi.string(), // optional for guests
  firstName: Joi.string()
    .min(3)
    .max(30)
    .pattern(/^[a-zA-Z]+$/)
    .messages({
      "string.pattern.base":
        '"{{#label}}" Numbers and Special Characters are not allowed',
    }),
  lastName: Joi.string()
    .min(3)
    .max(30)
    .pattern(/^[a-zA-Z]+$/)
    .messages({
      "string.pattern.base":
        '"{{#label}}" Numbers and Special Characters are not allowed',
    }),
  email: Joi.string().email(),
  content: Joi.string().required().min(3).max(100),
});

// ✅ Middleware
const validateMessage = async (req, res, next) => {
  try {
    let token = req.headers.authorization;
    let user = null;

    // -------------------------------
    // ✅ If token is provided, verify and fetch user
    // -------------------------------
    if (token) {
      const { id } = jwt.verify(token, process.env.ENCRYPTION_KEY);
      user = await User.findById(id);
      if (!user) return next(new AppError("User not found", 404));

      // Attach user for later use
      req.user = user;
    }

    // Normalize email to lowercase
    if (req.body.email) {
      req.body.email = req.body.email.toLowerCase();
    }

    // -------------------------------
    // ✅ Validate based on context
    // -------------------------------
    let validationData = {
      content: req.body.content,
    };

    if (user) {
      validationData.userId = user._id.toString();
    } else {
      validationData.firstName = req.body.firstName;
      validationData.lastName = req.body.lastName;
      validationData.email = req.body.email;
    }

    const { error } = messageSchema.validate(validationData);
    if (error) {
      return next(new AppError(error.message, 400, error.details));
    }

    next();
  } catch (err) {
    return next(new AppError("Invalid token", 401));
  }
};

module.exports = {
  validateMessage,
};
