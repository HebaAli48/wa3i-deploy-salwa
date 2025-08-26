const mongoose = require("mongoose");

const { Schema } = mongoose;
const { targetGroupsValues } = require("../utils/targetGroupsValues");
const researchSchema = new Schema({
  title: {
    type: String,
    required: true,
    minLength: 3,
  },

  file: {
    type: String,
  },
  image: {
    type: String,
  },
  targetGroupType: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "TargetGroup",
    required: true,
  },
  videoLink: {
    type: String,
  },
  description: {
    type: String,
  }
},
// Options for schema
{
  timestamps: true,
});

const Research = mongoose.model("researches", researchSchema);
module.exports = Research;
