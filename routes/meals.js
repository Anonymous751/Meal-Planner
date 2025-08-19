const express = require("express");
const router = express.Router();
const Meal = require("../models/Meal");

/**
 * GET all meals
 */

router.get("/", async (req, res) => {
  try {
    const meals = await Meal.find();

    if (req.headers["accept"]?.includes("application/json")) {
      return res.json(meals);
    }

    res.render("meals", { meals });
  } catch (err) {
    res
      .status(500)
      .json({ error: "Error fetching meals", details: err.message });
  }
});

/**
 * Show Add Meal form
 */

router.get("/add", (req, res) => {
  res.render("add-meal");
});

/**
 * Add new meal
 */

router.post("/add", async (req, res) => {
  try {
    const { name, type, calories, ingredients } = req.body;

    const meal = await Meal.create({
      name,
      type,
      calories,
      ingredients: Array.isArray(ingredients)
        ? ingredients.map((i) => i.trim())
        : ingredients.split(",").map((i) => i.trim()),
    });

    if (req.headers["accept"]?.includes("application/json")) {
      return res.status(201).json(meal);
    }

    res.redirect("/meals");
  } catch (err) {
    res.status(400).json({ error: "Error adding meal", details: err.message });
  }
});

/**
 * Show Edit Meal form (Browser only)
 */
router.get("/edit/:id", async (req, res) => {
  try {
    const meal = await Meal.findById(req.params.id);

    if (!meal) {
      return res.status(404).send("Meal not found");
    }

    res.render("edit-meal", { meal }); // Pass meal data to pre-fill the form
  } catch (err) {
    res.status(500).send("Error loading edit page");
  }
});

/**
 * Update meal by ID
 */

router.post("/edit/:id", async (req, res) => {
  try {
    const { name, type, calories, ingredients } = req.body;

    const updatedMeal = await Meal.findByIdAndUpdate(
      req.params.id,
      {
        name,
        type,
        calories,
        ingredients: Array.isArray(ingredients)
          ? ingredients.map((i) => i.trim())
          : ingredients.split(",").map((i) => i.trim()),
      },
      { new: true, runValidators: true }
    );

    if (!updatedMeal) {
      return res.status(404).json({ error: "Meal not found" });
    }

    if (req.headers["accept"]?.includes("application/json")) {
      return res.json(updatedMeal);
    }

    res.redirect("/meals");
  } catch (err) {
    res
      .status(400)
      .json({ error: "Error updating meal", details: err.message });
  }
});

/**
 * Delete meal
 */

router.post("/delete/:id", async (req, res) => {
  try {
    const deleted = await Meal.findByIdAndDelete(req.params.id);

    if (!deleted) {
      return res.status(404).json({ error: "Meal not found" });
    }

    if (req.headers["accept"]?.includes("application/json")) {
      return res.json({ message: "Meal deleted", deleted });
    }

    res.redirect("/meals");
  } catch (err) {
    res.status(500).json({ error: "Error deleting meal" });
  }
});

module.exports = router;
