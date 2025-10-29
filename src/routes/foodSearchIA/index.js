import express from 'express';
import multer from 'multer';
import { analyzeFoodImage } from '../../controllers/foodSearchIA/index.js';

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('El archivo debe ser una imagen'), false);
    }
  },
});

const router = express.Router();

router.post('/foods/analyze-image', upload.single('image'), analyzeFoodImage);

export default router;


