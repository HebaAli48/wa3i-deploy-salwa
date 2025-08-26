const SectionLayout = require("../models/SectionLayout");
const AppError = require("../utils/AppError");

//_________________________________//create new Section //_______________________________//
const createNewSection = async (req, res, next) => {
  try {
    const {
      title,
      description,
      videoTitle,
      videoUrl,
      fileTitle,
      imageTitle,
      order,
      status,
    } = req.body;

    const section = await SectionLayout.create({
      title,
      description,
      image: {
        title: imageTitle,
        url: req.files?.image?.[0]?.path || "",
      },
      file: {
        title: fileTitle,
        url: req.files?.file?.[0]?.path || "",
      },
      video: {
        title: videoTitle,
        url: videoUrl,
      },
      status: status || undefined,
      order,
    });

    res.status(201).json({
      message: "Section created successfully!",
      section,
    });
  } catch (err) {
    next(err);
  }
};
//_________________________________//update  Section //_______________________________//
const updateSection = async (req, res, next) => {
  try {
    const { id } = req.params;
    const {
      title,
      description,
      videoTitle,
      videoUrl,
      fileTitle,
      imageTitle,
      order,
      status,
    } = req.body;

    const updatePayload = {
      ...(title && { title }),
      ...(description && { description }),
      ...(order && { order }),
      ...(status && { status }),
    };

    if (videoTitle || videoUrl) {
      updatePayload.video = {
        title: videoTitle,
        url: videoUrl,
      };
    }

    if (req.files?.image?.[0]) {
      updatePayload.image = {
        title: imageTitle,
        url: req.files.image[0].path,
      };
    }

    if (req.files?.file?.[0]) {
      updatePayload.file = {
        title: fileTitle,
        url: req.files.file[0].path,
      };
    }

    const updatedSection = await SectionLayout.findByIdAndUpdate(
      id,
      updatePayload,
      { new: true }
    );

    if (!updatedSection) {
      return res.status(404).json({ message: "Section not found" });
    }

    res.status(200).json({
      message: "Section updated successfully!",
      updatedSection,
    });
  } catch (err) {
    next(err);
  }
};
//_________________________________//add multiple Sections //_______________________________//
const createMultipleSections = async (req, res, next) => {
  try {
    const sectionsData = req.body.sections; // Expecting array of objects in req.body.sections

    if (!Array.isArray(sectionsData)) {
      return res.status(400).json({ message: "sections must be an array" });
    }

    const sections = await SectionLayout.insertMany(sectionsData);

    res.status(201).json({
      message: `${sections.length} sections created successfully`,
      sections,
    });
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createNewSection,
  updateSection,
  createMultipleSections,
};
