import RMQueryController from './RMQueryController.js';
import RMMutationController from './RMMutationController.js';

const query = new RMQueryController();
const mutation = new RMMutationController();

export const calculateOneRepMax = query.calculateOneRepMax.bind(query);
export const getRMProgress = query.getRMProgress.bind(query);
export const saveOneRepMax = mutation.saveOneRepMax.bind(mutation);


