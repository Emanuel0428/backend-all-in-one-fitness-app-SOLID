import DashboardQueryController from './DashboardQueryController.js';

const controller = new DashboardQueryController();

export const getDashboardData = controller.getDashboardData.bind(controller);


