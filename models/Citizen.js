const mongoose = require("mongoose");

const citizenSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
    },

    lastName: {
      type: String,
      required: true,
    },

    middleName: {
      type: String,
      default: "",
    },

    passport: {
      type: String,
      required: true,
      unique: true,
    },

    pinfl: {
      type: String,
      required: true,
      unique: true,
    },

    birthDate: {
      type: Date,
      required: true,
    },

    gender: {
      type: String,
      enum: ["Erkak", "Ayol"],
      required: true,
    },

    phone: {
      type: String,
    },

    address: {
      type: String,
      required: true,
    },

    nationality: {
      type: String,
      default: "O'zbekiston",
    },

    married: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);


module.exports = mongoose.model("Citizen", citizenSchema);