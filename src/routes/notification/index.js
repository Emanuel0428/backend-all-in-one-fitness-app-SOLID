import express from 'express';
import {
  saveNotification,
  getUserNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  deleteNotification,
  getUnreadNotificationCount,
  sendNotification,
  archiveNotification,
  getNotificationState,
  getNotificationsByState
} from '../../controllers/notification/index.js';

const router = express.Router();

router.post('/notifications', saveNotification);
router.get('/notifications', getUserNotifications);
router.put('/notifications/:notificationId/read', markNotificationAsRead);
router.put('/notifications/read-all', markAllNotificationsAsRead);
router.delete('/notifications/:notificationId', deleteNotification);
router.get('/notifications/unread-count', getUnreadNotificationCount);

// Nuevos endpoints para el patrón State
router.put('/notifications/:notificationId/send', sendNotification);
router.put('/notifications/:notificationId/archive', archiveNotification);
router.get('/notifications/:notificationId/state', getNotificationState);
router.get('/notifications/by-state', getNotificationsByState);

export default router;


