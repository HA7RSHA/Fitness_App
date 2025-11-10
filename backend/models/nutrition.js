import mongoose from 'mongoose';

const nutritionSchema = new mongoose.Schema({
  meal: {
    type: String,
    required: true
  },
  calories: {
    type: Number,
    required: true
  },
  protein: {
    type: Number,
    required: true
  },
  userId: {
    type: String,
    required: true
  }
}, {
  timestamps: true
});

export default mongoose.model('Nutrition', nutritionSchema);