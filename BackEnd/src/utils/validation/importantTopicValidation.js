const Joi = require("joi");
const AppError = require("../AppError");
const { targetGroupsValues } = require("../targetGroupsValues");
const TargetGroup = require("../../models/TargetGroup");
const ImportantTopicGroup = require("../../models/ImportantTopicGroup");

const importantTopicSchema = Joi.object({
  defination: Joi.string().min(3).required(),
  definationTopic: Joi.string().min(3).required(),
  title: Joi.string().min(3).required(),
  titleTopic: Joi.string().min(3).required(),
  importantTopicGroupType: Joi.string().min(3).required(),
  targetGroupType: Joi.string().required(),
});

const validateImportantTopic = async (req, res, next) => {
  // console.log(req.body);
  const {
    defination,
    definationTopic,
    title,
    titleTopic,
    targetGroupType,
    importantTopicGroupType,
  } = req.body;
  // console.log("in valid");
  // Check if the targetGroup exists in the database
  const foundedTargetGroup = await TargetGroup.findById(targetGroupType);
  if (!foundedTargetGroup) {
    // If targetGroup does not exist, send a 404 Not Found response
    return next(new AppError(`Invalid targetGroup id`, 404));
  }

  // Check if the important topic group exists in the database
  const foundedImportantTopicGroupType = await ImportantTopicGroup.findById(
    importantTopicGroupType
  );
  if (!foundedImportantTopicGroupType) {
    // If targetGroup does not exist, send a 404 Not Found response
    return next(new AppError(`Invalid ImportantTopicGroupType id`, 404));
  }

  const { error } = importantTopicSchema.validate({
    defination,
    definationTopic,
    title,
    titleTopic,
    targetGroupType,
    importantTopicGroupType,
  });

  if (error) {
    // console.log(error);
    return next(new AppError(error.message, 400, error.details));
  }

  next();
};

const importantTopicEditSchema = Joi.object({
  title: Joi.string().trim().required().messages({
    "string.empty": "عنوان الموضوع مطلوب",
    "any.required": "عنوان الموضوع مطلوب",
  }),
  description: Joi.string().trim().required().messages({
    "string.empty": "وصف الموضوع مطلوب",
    "any.required": "وصف الموضوع مطلوب",
  }),

  // title: Joi.string().trim().min(3).max(75).required().messages({
  //   "string.empty": "عنوان الموضوع مطلوب",
  //   "any.required": "عنوان الموضوع مطلوب",
  //   "string.min": "عنوان الموضوع يجب أن يحتوي على 3 أحرف على الأقل",
  //   "string.max": "عنوان الموضوع يجب ألا يتجاوز 75 حرفًا",
  // }),

  // description: Joi.string().trim().min(3).max(150).required().messages({
  //   "string.empty": "وصف الموضوع مطلوب",
  //   "any.required": "وصف الموضوع مطلوب",
  //   "string.min": "وصف الموضوع يجب أن يحتوي على 3 أحرف على الأقل",
  //   "string.max": "وصف الموضوع يجب ألا يتجاوز 150 حرفًا",
  // }),

  category: Joi.string().trim().required().messages({
    "string.empty": "تصنيف الموضوع مطلوب",
    "any.required": "تصنيف الموضوع مطلوب",
  }),
  "cover[title]": Joi.string().trim().required().messages({
    "string.empty": "النص البديل لصورة الغلاف مطلوب",
    "any.required": "النص البديل لصورة الغلاف مطلوب",
  }),
  targetGroupType: Joi.alternatives()
    .try(Joi.array().items(Joi.string().trim()).min(1), Joi.string().trim())
    .required()
    .messages({
      "array.min": "يجب اختيار فئة مستهدفة واحدة على الأقل",
      "any.required": "يجب اختيار فئة مستهدفة واحدة على الأقل",
    }),
  sections: Joi.array()
    .min(1)
    .items(
      Joi.object({
        id: Joi.string().allow(null),
        title: Joi.string().trim().required().messages({
          "string.empty": "عنوان القسم مطلوب",
          "any.required": "عنوان القسم مطلوب",
        }),
        description: Joi.string().trim().required().messages({
          "string.empty": "وصف القسم مطلوب",
          "any.required": "وصف القسم مطلوب",
        }),
        order: Joi.number(),
        image: Joi.object({
          title: Joi.string()
            .trim()
            .when(Joi.ref("url"), {
              is: Joi.string().min(1),
              then: Joi.string().trim().required().messages({
                "string.empty": "النص البديل للصورة مطلوب عند وجود رابط الصورة",
                "any.required": "النص البديل للصورة مطلوب عند وجود رابط الصورة",
              }),
              otherwise: Joi.string().trim().allow(""),
            }),
          url: Joi.string().allow(""),
          file: Joi.any().optional(),
        }).optional(),
        file: Joi.object({
          title: Joi.string()
            .trim()
            .when(Joi.ref("url"), {
              is: Joi.string().min(1),
              then: Joi.string().trim().required().messages({
                "string.empty": "عنوان الملف مطلوب عند وجود رابط الملف",
                "any.required": "عنوان الملف مطلوب عند وجود رابط الملف",
              }),
              otherwise: Joi.string().trim().allow(""),
            }),
          url: Joi.string().allow(""),
          file: Joi.any().optional(),
        }).optional(),
        video: Joi.object({
          title: Joi.string()
            .trim()
            .when(Joi.ref("url"), {
              is: Joi.string().min(1),
              then: Joi.string().trim().required().messages({
                "string.empty": "عنوان الفيديو مطلوب عند وجود رابط الفيديو",
                "any.required": "عنوان الفيديو مطلوب عند وجود رابط الفيديو",
              }),
              otherwise: Joi.string().trim().allow(""),
            }),
          url: Joi.string().uri().allow("").messages({
            "string.uri": "رابط الفيديو غير صحيح",
          }),
        }).optional(),
      })
    )
    .required()
    .messages({
      "array.min": "يجب إضافة قسم واحد على الأقل",
      "any.required": "يجب إضافة قسم واحد على الأقل",
    }),
});

const validateEditImportantTopic = async (req, res, next) => {
  // Convert form data to a format Joi can validate
  const dataToValidate = {
    ...req.body,
    "cover[title]": req.body.cover?.title || req.body["cover[title]"] || "",
    targetGroupType: Array.isArray(req.body.targetGroupType)
      ? req.body.targetGroupType
      : [req.body.targetGroupType].filter(Boolean),
    sections: [],
  };

  // Reconstruct sections array from form data
  let index = 0;
  while (true) {
    const sectionTitle =
      req.body[`sections[${index}][title]`] ||
      (req.body.sections && req.body.sections[index]?.title);
    if (!sectionTitle) break;

    dataToValidate.sections.push({
      id:
        req.body[`sections[${index}][id]`] ||
        (req.body.sections && req.body.sections[index]?.id) ||
        null,
      title: sectionTitle,
      description:
        req.body[`sections[${index}][description]`] ||
        (req.body.sections && req.body.sections[index]?.description) ||
        "",
      order:
        req.body[`sections[${index}][order]`] ||
        (req.body.sections && req.body.sections[index]?.order) ||
        index,
      image: {
        title:
          req.body[`sections[${index}][image][title]`] ||
          (req.body.sections && req.body.sections[index]?.image?.title) ||
          "",
        url:
          req.body[`sections[${index}][image][existingImageUrl]`] ||
          (req.body.sections && req.body.sections[index]?.image?.url) ||
          "",
      },
      file: {
        title:
          req.body[`sections[${index}][file][title]`] ||
          (req.body.sections && req.body.sections[index]?.file?.title) ||
          "",
        url:
          req.body[`sections[${index}][file][existingFileUrl]`] ||
          (req.body.sections && req.body.sections[index]?.file?.url) ||
          "",
      },
      video: {
        title:
          req.body[`sections[${index}][video][title]`] ||
          (req.body.sections && req.body.sections[index]?.video?.title) ||
          "",
        url:
          req.body[`sections[${index}][video][url]`] ||
          (req.body.sections && req.body.sections[index]?.video?.url) ||
          "",
      },
    });
    index++;
  }

  const { error } = importantTopicEditSchema.validate(dataToValidate, {
    abortEarly: false,
    allowUnknown: true,
  });

  if (error) {
    const errorMessages = error.details.map((detail) => detail.message);
    return next(new AppError(errorMessages.join(", "), 400));
  }

  next();
};

module.exports = { validateImportantTopic, validateEditImportantTopic };
