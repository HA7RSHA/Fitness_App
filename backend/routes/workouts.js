import express from 'express';
import Workout from '../models/workout.js';

const router = express.Router();

// Get all workouts for a user
router.get('/:userId', async (req, res) => {
  try {
    const workouts = await Workout.find({ userId: req.params.userId });
    res.json(workouts);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Add a new workout
router.post('/', async (req, res) => {
  const workout = new Workout({
    name: req.body.name,
    calories: req.body.calories,
    duration: req.body.duration,
    type: req.body.type,
    userId: req.body.userId
  });

  try {
    const newWorkout = await workout.save();
    res.status(201).json(newWorkout);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Delete a workout
router.delete('/:id', async (req, res) => {
  try {
    await Workout.findByIdAndDelete(req.params.id);
    res.json({ message: 'Workout deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;