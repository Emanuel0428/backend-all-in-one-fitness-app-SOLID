import ProfileQueryController from './ProfileQueryController.js';
import ProfileMutationController from './ProfileMutationController.js';

const queryController = new ProfileQueryController();
const mutationController = new ProfileMutationController();

export const getProfileById = queryController.getProfileById.bind(queryController);
export const getProfileByEmail = queryController.getProfileByEmail.bind(queryController);

export const createOrUpdateProfile = mutationController.createOrUpdateProfile.bind(mutationController);
export const getPersonalizedSuggestions = mutationController.getPersonalizedSuggestions.bind(mutationController);
export const getProfileStats = mutationController.getProfileStats.bind(mutationController);


