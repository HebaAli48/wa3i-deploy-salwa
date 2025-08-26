const mongoose = require("mongoose");

const countrySchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true, // Automatically manage created_at and updated_at fields
  }
);

const Country = mongoose.model("countries", countrySchema);

module.exports = Country;
