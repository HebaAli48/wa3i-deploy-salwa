const Joi = require("joi");
const AppError = require("../AppError");
const { targetGroupsValues } = require("../targetGroupsValues");
const User = require("../../models/User");
const TargetGroup = require("../../models/TargetGroup");
const Governorate = require("../../models/Governorate");
// Schemas
const regSchema = Joi.object({
  firstName: Joi.string()
    .min(3)
    .max(30)
    .required()
    .pattern(/^[a-zA-Z]+$/)
    .messages({
      "string.base": "First Name must be a string",
      "string.empty": "First Name is required",
      "string.min": "First Name must be at least 3 characters",
      "string.max": "First Name must be at most 30 characters",
      "string.pattern.base":
        "First Name Numbers and Special Characters are not allowed",
      "any.required": "First Name is required",
    }),

  lastName: Joi.string()
    .min(3)
    .max(30)
    .required()
    .pattern(/^[a-zA-Z]+$/)
    .messages({
      "string.base": "Last Name must be a string",
      "string.empty": "Last Name is required",
      "string.min": "Last Name must be at least 3 characters",
      "string.max": "Last Name must be at most 30 characters",
      "string.pattern.base":
        "Last Name Numbers and Special Characters are not allowed",
      "any.required": "Last Name is required",
    }),

  password: Joi.string()
    .min(8)
    .required()
    .custom((value, helpers) => {
      const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*])/;
      if (!regex.test(value)) {
        return helpers.message(
          "Password must contain at least one uppercase letter, one lowercase letter, and one special character"
        );
      }
      return value;
    })
    .messages({
      "string.base": "Password must be a string",
      "string.empty": "Password is required",
      "string.min": "Password must be at least 8 characters",
      "any.required": "Password is required",
    }),

  confirmPassword: Joi.string()
    .valid(Joi.ref("password"))
    .required()
    .label("Confirm password")
    .messages({
      "any.only": 'Confirm password does not match "Password"',
      "string.empty": "Confirm password is required",
      "any.required": "Confirm password is required",
    }),

  email: Joi.string().email().required().messages({
    "string.base": "Email must be a string",
    "string.email": "Email must be a valid email",
    "string.empty": "Email is required",
    "any.required": "Email is required",
  }),

  mobile: Joi.string().length(11).required().pattern(/^\d+$/).messages({
    "string.base": "Mobile must be a string of digits",
    "string.empty": "Mobile is required",
    "string.length": "Mobile must be exactly 11 digits",
    "string.pattern.base": "Mobile should only contain numbers",
    "any.required": "Mobile is required",
  }),

  nationalId: Joi.string().length(14).pattern(/^\d+$/).messages({
    "string.base": "National ID must be a string of digits",
    "string.length": "National ID must be exactly 14 digits",
    "string.pattern.base": "National ID should only contain numbers",
  }),

  gender: Joi.string().required().valid("ذكر", "أنثى").messages({
    "any.only": 'Gender must be either "ذكر" or "أنثى"',
    "string.base": "Gender must be a string",
    "string.empty": "Gender is required",
    "any.required": "Gender is required",
  }),

  birthdate: Joi.date().max("now").required().messages({
    "date.base": "Birthdate must be a valid date",
    "date.max": "Birthdate cannot be in the future",
    "any.required": "Birthdate is required",
  }),

  userInterests: Joi.array().required().messages({
    "array.base": "User Interests must be an array",
    "any.required": "User Interests are required",
  }),

  // userTargetGroupId: Joi.string().required().messages({
  //   "string.base": "Target Group must be a string",
  //   "string.empty": "Target Group is required",
  //   "any.required": "Target Group is required",
  // }),

  governorate: Joi.string().required().messages({
    "string.base": "Governorate must be a string",
    "string.empty": "Governorate is required",
    "any.required": "Governorate is required",
  }),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),

  password: Joi.string().required(),
});
// must make seprate validation for info and for password ===> done
const editInfoSchema = Joi.object({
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
  password: Joi.string()
    .min(8)

    .custom((value, helpers) => {
      const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*])/;
      if (!regex.test(value)) {
        return helpers.message(
          "Password must contain at least one uppercase letter, one lowercase letter, and one special character"
        );
      }
      return value;
    }),
  email: Joi.string().email(),
  mobile: Joi.string().length(11).pattern(/^\d+$/).messages({
    "string.pattern.base": '"{{#label}}" Should only contain numbers',
  }), // Validate as a string with length 11
  nationalId: Joi.string().length(14).pattern(/^\d+$/).messages({
    "string.pattern.base": '"{{#label}}" Should only contain numbers',
  }), // Validate as a string with length 11

  confirmPassword: Joi.string()
    .valid(Joi.ref("password"))

    .label("Confirm password"),
  gender: Joi.string().valid("ذكر", "أنثى"),
  birthdate: Joi.date().max("now"), // Ensures registerStart_at is not before the current date and time
  userInterests: Joi.array(),

  // userTargetGroupId: Joi.string(),
  governorate: Joi.string(),
});
const editPasswordSchema = Joi.object({
  currentPassword: Joi.string().min(8).required(),
  newPassword: Joi.string()
    .min(8)
    .required()
    .custom((value, helpers) => {
      const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*])/;
      if (!regex.test(value)) {
        return helpers.message(
          "Password must contain at least one uppercase letter, one lowercase letter, and one special character"
        );
      }
      return value;
    }),
  confirmPassword: Joi.string()
    .required()
    .valid(Joi.ref("newPassword"))

    .label("Confirm password"),
});

// validation
const validateReg = async (req, res, next) => {
  req.body.email = req.body.email.toLowerCase();
  const {
    firstName,
    lastName,
    mobile,
    nationalId,
    confirmPassword,
    email,
    password,
    birthdate,
    gender,
    userInterests,
    // userTargetGroupId,
    governorate,
  } = req.body;
  // Check if the governorate exists in the database
  const foundedGovernorate = await Governorate.findById(governorate);
  if (!foundedGovernorate) {
    // If targetGroup does not exist, send a 404 Not Found response
    return next(new AppError(`Invalid governorate id `, 404));
  }

  // // Check if all userInterests exist in the database
  // const invaliduserInterests = [];
  // await Promise.all(
  //   userInterests.map(async (interest, index) => {
  //     const foundedInterest = await TargetGroup.findById(interest);
  //     if (!foundedInterest) {
  //       invaliduserInterests.push(index);
  //     }
  //   })
  // );

  // if (invaliduserInterests.length > 0) {
  //   // If any interest does not exist, send a 404 Not Found response
  //   return next(
  //     new AppError(
  //       `Invalid userInterests id in index ${invaliduserInterests.join(
  //         " and "
  //       )}`,
  //       404
  //     )
  //   );
  // }

  const { error } = regSchema.validate({
    firstName,
    lastName,
    mobile,
    nationalId,
    confirmPassword,
    email,
    password,
    birthdate,
    gender,
    userInterests,
    // userTargetGroupId,
    governorate,
  });
  if (error) {
    // console.log(error);

    return next(new AppError(error?.message, 400, error?.details));
  }

  next();
};

const validateLogin = async (req, res, next) => {
  req.body.email = req.body.email.toLowerCase();
  const { email, password } = req.body;
  const { error } = loginSchema.validate({ email, password });
  if (error) {
    return next(new AppError(error?.message, 400, error?.details));
  }
  next();
};
const validateEditInfo = async (req, res, next) => {
  req.body.email = req.body.email?.toLowerCase();
  const {
    firstName,
    lastName,
    mobile,
    nationalId,
    confirmPassword,
    email,
    password,
    birthdate,
    gender,
    userInterests,
    // userTargetGroupId,
    governorate,
  } = req.body;
  // console.log("🚀 ~ validateEditInfo ~ governorate:", governorate);
  // console.log(userInterests);

  // Check if the governorate exists in the database
  const foundedGovernorate = await Governorate.findById(governorate);
  if (!foundedGovernorate) {
    // If targetGroup does not exist, send a 404 Not Found response
    return next(new AppError(`Invalid governorate id `, 404));
  }

  // Check if all userInterests exist in the database
  const invaliduserInterests = [];
  await Promise.all(
    userInterests.map(async (interest, index) => {
      const foundedInterest = await TargetGroup.findById(interest);
      if (!foundedInterest) {
        invaliduserInterests.push(index);
      }
    })
  );

  if (invaliduserInterests.length > 0) {
    // If any interest does not exist, send a 404 Not Found response
    return next(
      new AppError(
        `Invalid userInterests id in index ${invaliduserInterests.join(
          " and "
        )}`,
        404
      )
    );
  }

  const { error } = editInfoSchema.validate({
    firstName,
    lastName,
    mobile,
    nationalId,
    confirmPassword,
    email,
    password,
    birthdate,
    gender,
    userInterests,
    // userTargetGroupId,
    governorate,
  });
  if (error) {
    // console.log(error);

    return next(new AppError(error?.message, 400, error?.details));
  }

  next();
};
const validateEditPassword = async (req, res, next) => {
  const { currentPassword, newPassword, confirmPassword } = req.body;
  // // Check if the email already exists in the database
  // if (await User.findOne({ email })) {
  //   // If email exists, send a 409 Conflict response
  //   return res
  //     .status(409)
  //     .send({ message: "This Email is already registered" });
  // }

  const { error } = editPasswordSchema.validate({
    currentPassword,
    newPassword,
    confirmPassword,
  });
  if (error) {
    // console.log(error);

    return next(new AppError(error?.message, 400, error?.details));
  }

  next();
};

module.exports = {
  validateReg,
  validateLogin,
  validateEditInfo,
  validateEditPassword,
};
