import express from 'express';
import { handleGetUserSubscription, handleUpgradeSubscription } from '../../controllers/subscription/index.js';

const router = express.Router();

router.get('/get-user-subscription', handleGetUserSubscription);
router.post('/upgrade-subscription', handleUpgradeSubscription);

export default router;


