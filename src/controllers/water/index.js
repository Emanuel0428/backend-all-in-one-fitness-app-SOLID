import WaterQueryController from './WaterQueryController.js';
import WaterMutationController from './WaterMutationController.js';

const query = new WaterQueryController();
const mutation = new WaterMutationController();

export const getWaterByUserAndDate = query.getWaterByUserAndDate.bind(query);
export const getBottleSize = query.getBottleSize.bind(query);
export const getWaterGoal = query.getWaterGoal.bind(query);

export const updateWaterData = mutation.updateWaterData.bind(mutation);
export const setWaterGoal = mutation.setWaterGoal.bind(mutation);


