const mongoose = require("mongoose");

const { Schema } = mongoose;
const safetyGuideSchema = new Schema({
  name: {
    type: String,
    required: true,
  },

  logo: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  definationTopic: {
    type: String,
    required: true,
  },
  title: {
    type: String,
    required: true,
  },
  titleTopic: {
    type: String,
    required: true,
  },
  type: {
    type: String,
    required: true,
  }
},
// Options for schema
{
  timestamps: true,
});

const SafetyGuide = mongoose.model("safety-guides", safetyGuideSchema);
module.exports = SafetyGuide;
