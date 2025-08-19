const mongoose = require("mongoose");

const mealSchema = new mongoose.Schema(
  {
    userId: {
      type: String,
      required: [false, "UserId is required"],
    },
    name: {
      type: String,
      required: [true, "Meal name is required"],
      trim: true,
      minlength: [2, "Meal name must be at least 2 characters"],
      maxlength: [50, "Meal name cannot exceed 50 characters"],
    },
    type: {
      type: String,
      enum: {
        values: ["Breakfast", "Lunch", "Dinner"],
        message: "{VALUE} is not a valid meal type",
      },
      required: [true, "Meal type is required"],
    },
    calories: {
      type: Number,
      required: [true, "Calories are required"],
      min: [0, "Calories cannot be negative"],
      max: [5000, "Calories cannot exceed 5000"],
    },
    ingredients: {
      type: [String],
      required: [true, "Ingredients are required"],
      validate: {
        validator: (arr) => arr.length > 0,
        message: "At least one ingredient is required",
      },
    },

    date: {
      type: Date,
      required: [true, "Date is required"],
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Meal", mealSchema);
