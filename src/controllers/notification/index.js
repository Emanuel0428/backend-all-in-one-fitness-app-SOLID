import NotificationQueryController from './NotificationQueryController.js';
import NotificationMutationController from './NotificationMutationController.js';

const query = new NotificationQueryController();
const mutation = new NotificationMutationController();

export const getUserNotifications = query.getUserNotifications.bind(query);
export const getUnreadNotificationCount = query.getUnreadNotificationCount.bind(query);

export const saveNotification = mutation.saveNotification.bind(mutation);
export const markNotificationAsRead = mutation.markNotificationAsRead.bind(mutation);
export const markAllNotificationsAsRead = mutation.markAllNotificationsAsRead.bind(mutation);
export const deleteNotification = mutation.deleteNotification.bind(mutation);
export const sendNotification = mutation.sendNotification.bind(mutation);
export const archiveNotification = mutation.archiveNotification.bind(mutation);

export const getNotificationState = query.getNotificationState.bind(query);
export const getNotificationsByState = query.getNotificationsByState.bind(query);


