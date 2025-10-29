import SubscriptionQueryController from './SubscriptionQueryController.js';
import SubscriptionMutationController from './SubscriptionMutationController.js';

const query = new SubscriptionQueryController();
const mutation = new SubscriptionMutationController();

export const handleGetUserSubscription = query.handleGetUserSubscription.bind(query);
export const handleUpgradeSubscription = mutation.handleUpgradeSubscription.bind(mutation);


