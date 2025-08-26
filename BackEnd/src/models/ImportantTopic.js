const mongoose = require("mongoose");

const { Schema } = mongoose;
const { targetGroupsValues } = require("../utils/targetGroupsValues");
const { statuses, translations } = require("../utils/localization");

const importantTopicSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      enum: ["Risks", "Safety Skills", "Support"],
      required: true,
    },
    cover: {
      title: {
        type: String,
        required: true,
      },
      image: {
        type: String,
        required: true,
      },
    },
    content: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Section-layout",
        required: true,
      },
    ],
    targetGroupType: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Target-group",
        required: true,
      },
    ],
    status: {
      type: String,
      enum: statuses,
      default: translations.active,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtual for target groups
importantTopicSchema.virtual("targetGroups", {
  ref: "Target-group",
  localField: "targetGroupType",
  foreignField: "_id",
});

// Virtual for sections (content) - sorted by order field
importantTopicSchema.virtual("orderedSections", {
  ref: "Section-layout",
  localField: "content",
  foreignField: "_id",
  options: {
    sort: { order: 1 }, // Sort sections by order field ascending
  },
});

// Population middleware for find queries
importantTopicSchema.pre("find", function (next) {
  this.populate({
    path: "targetGroups",
    select: "-__v -createdAt -updatedAt", // exclude unnecessary fields
  }).populate({
    path: "orderedSections",
    select: "-__v -createdAt -updatedAt",
    options: { sort: { order: 1 } }, // Ensure sorting
  });
  next();
});

// Population middleware for findOne queries
importantTopicSchema.pre("findOne", function (next) {
  this.populate({
    path: "targetGroups",
    select: "-__v -createdAt -updatedAt",
  }).populate({
    path: "orderedSections",
    select: "-__v -createdAt -updatedAt",
    options: { sort: { order: 1 } },
  });
  next();
});

// Add instance method to get sections in order
importantTopicSchema.methods.getOrderedSections = async function () {
  await this.populate({
    path: "orderedSections",
    options: { sort: { order: 1 } },
  });
  return this.orderedSections;
};

const ImportantTopic = mongoose.model("important-topics", importantTopicSchema);
module.exports = ImportantTopic;
