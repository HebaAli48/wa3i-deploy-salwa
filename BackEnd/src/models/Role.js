const mongoose = require("mongoose");
const ROLES = require("../utils/roles/roles");

const { Schema } = mongoose;
const roleSchema = new Schema(
  {
    type: {
      type: String,
      enum: Object.values(ROLES),
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Role = mongoose.model("Roles", roleSchema);
module.exports = Role;
