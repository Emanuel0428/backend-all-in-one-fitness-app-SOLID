import express from 'express';
import {
  searchFoods,
  addFood,
  getFoodsByUserAndDate,
  deleteFood,
  updateFood
} from '../../controllers/food/index.js';

const router = express.Router();

router.get('/foods/search', searchFoods);
router.post('/foods/add', addFood);
router.get('/foods/user', getFoodsByUserAndDate);
router.delete('/foods/delete', deleteFood);
router.put('/foods/update', updateFood);

export default router;


