import express from 'express';
import Nutrition from '../models/nutrition.js';

const router = express.Router();

// Get all nutrition entries for a user
router.get('/:userId', async (req, res) => {
  try {
    const nutritionEntries = await Nutrition.find({ userId: req.params.userId });
    res.json(nutritionEntries);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add a new nutrition entry
router.post('/', async (req, res) => {
  const nutrition = new Nutrition({
    meal: req.body.meal,
    calories: req.body.calories,
    protein: req.body.protein,
    userId: req.body.userId
  });

  try {
    const newNutrition = await nutrition.save();
    res.status(201).json(newNutrition);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete a nutrition entry
router.delete('/:id', async (req, res) => {
  try {
    await Nutrition.findByIdAndDelete(req.params.id);
    res.json({ message: 'Nutrition entry deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;