const mongoose = require("mongoose");
const { Schema } = mongoose;
const {
  targetGroupsValues,
  targetGroupTypes,
  targetGroupColors,
} = require("../utils/targetGroupsValues");

const targetGroupSchema = new Schema(
  {
    type: {
      type: String,
      enum: targetGroupTypes, // Use the extracted types
      required: true,
      unique: true,
    },
    color: {
      type: String,
      enum: targetGroupColors, // Use the extracted colors
      required: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// Virtuals and middleware remain the same
targetGroupSchema.virtual("events", {
  ref: "events",
  localField: "_id",
  foreignField: "targetGroupType",
});

targetGroupSchema.virtual("important-topics", {
  ref: "important-topics",
  localField: "_id",
  foreignField: "targetGroupType",
});

function autoPopulateEvents(next) {
  this.populate("events");
  next();
}

function autoPopulateImportantTopic(next) {
  this.populate("important-topics");
  next();
}

targetGroupSchema.pre("findOne", autoPopulateEvents);
targetGroupSchema.pre("findOne", autoPopulateImportantTopic);

const TargetGroup = mongoose.model("Target-group", targetGroupSchema);
module.exports = TargetGroup;
