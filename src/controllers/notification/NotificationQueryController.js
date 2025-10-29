import NotificationServiceFactory from '../../services/notification/NotificationServiceFactory.js';

const notificationService = NotificationServiceFactory.getNotificationService();

export default class NotificationQueryController {
  async getUserNotifications(req, res) {
    try {
      const { email, limit = 10, offset = 0 } = req.query;
      if (!email) {
        return res.status(400).json({ success: false, error: 'Email es requerido.' });
      }
      const notifications = await notificationService.getUserNotifications(email, parseInt(limit), parseInt(offset));
      return res.status(200).json({ success: true, notifications, total: notifications.length });
    } catch (error) {
      console.error('Error en getUserNotifications:', error);
      return res.status(500).json({ success: false, error: error.message || 'Error al obtener las notificaciones.' });
    }
  }

  async getUnreadNotificationCount(req, res) {
    try {
      const { email } = req.query;
      if (!email) {
        return res.status(400).json({ success: false, error: 'Email es requerido.' });
      }
      const count = await notificationService.getUnreadNotificationCount(email);
      return res.status(200).json({ success: true, count });
    } catch (error) {
      console.error('Error en getUnreadNotificationCount:', error);
      return res.status(500).json({ success: false, error: error.message || 'Error al obtener el conteo de notificaciones no leídas.' });
    }
  }

  async getNotificationState(req, res) {
    try {
      const { notificationId } = req.params;
      if (!notificationId) {
        return res.status(400).json({ success: false, error: 'ID de notificación es requerido.' });
      }
      const state = await notificationService.getNotificationState(notificationId);
      return res.status(200).json({ success: true, state });
    } catch (error) {
      console.error('Error en getNotificationState:', error);
      return res.status(500).json({ success: false, error: error.message || 'Error al obtener el estado de la notificación.' });
    }
  }

  async getNotificationsByState(req, res) {
    try {
      const { email, state, limit = 10, offset = 0 } = req.query;
      if (!email) {
        return res.status(400).json({ success: false, error: 'Email es requerido.' });
      }
      if (!state) {
        return res.status(400).json({ success: false, error: 'Estado es requerido.' });
      }
      const notifications = await notificationService.getNotificationsByState(
        email, 
        state, 
        parseInt(limit), 
        parseInt(offset)
      );
      return res.status(200).json({ success: true, notifications, total: notifications.length });
    } catch (error) {
      console.error('Error en getNotificationsByState:', error);
      return res.status(500).json({ success: false, error: error.message || 'Error al obtener las notificaciones por estado.' });
    }
  }
}


