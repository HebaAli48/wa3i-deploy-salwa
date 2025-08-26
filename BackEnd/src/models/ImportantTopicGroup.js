const mongoose = require("mongoose");

const { Schema } = mongoose;
const { targetGroupsValues } = require("../utils/targetGroupsValues");
const importantTopicGroupSchema = new Schema(
  {
    category: {
      type: String,
      enum: ["Risks", "Safety Skills", "Support"],
      required: true,
    },

    description: {
      type: String,
      required: true,
      minLength: 3,
    },
    name: {
      type: String,
      required: true,
      minLength: 3,
      unique: true,
    },
    LogoImage: {
      type: String,
      required: true,
    },
  },
  // Options for schema
  {
    timestamps: true,
  }
);

const ImportantTopicGroup = mongoose.model(
  "important-topics-groups",
  importantTopicGroupSchema
);
module.exports = ImportantTopicGroup;
