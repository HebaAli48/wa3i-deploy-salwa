const mongoose = require("mongoose");

const { Schema } = mongoose;
const { targetGroupsValues } = require("../utils/targetGroupsValues");
const awarenessToolsSchema = new Schema({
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

const AwarenessTool = mongoose.model("awareness-Tools", awarenessToolsSchema);
module.exports = AwarenessTool;
