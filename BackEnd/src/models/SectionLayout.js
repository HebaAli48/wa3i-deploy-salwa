const mongoose = require("mongoose");
const { statuses, translations } = require("../utils/localization");

const sectionLayoutSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      minLength: 3,
    },
    description: {
      type: String,
      required: true,
      minLength: 3,
    },
    image: {
      url: {
        type: String,
      },
      title: {
        type: String,
      },
    },
    video: {
      url: {
        type: String,
      },
      title: {
        type: String,
      },
    },
    file: {
      url: {
        type: String,
      },
      title: {
        type: String,
      },
    },
    status: {
      type: String,
      enum: statuses,
      default: translations.active,
    },
    order: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

const SectionLayout = mongoose.model("Section-layout", sectionLayoutSchema);

module.exports = SectionLayout;
