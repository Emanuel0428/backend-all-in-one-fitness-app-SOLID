import NotificationServiceFactory from '../../services/notification/NotificationServiceFactory.js';

const notificationService = NotificationServiceFactory.getNotificationService();

export default class NotificationMutationController {
  async saveNotification(req, res) {
    try {
      const notificationData = req.body;
      if (!notificationData.idusuario || !notificationData.message) {
        return res.status(400).json({ success: false, error: 'ID de usuario y mensaje son requeridos.' });
      }
      const notification = await notificationService.saveNotification(notificationData);
      return res.status(201).json({ success: true, notification, message: 'Notificación guardada exitosamente.' });
    } catch (error) {
      console.error('Error en saveNotification:', error);
      return res.status(500).json({ success: false, error: error.message || 'Error al guardar la notificación.' });
    }
  }

  async markNotificationAsRead(req, res) {
    try {
      const { notificationId } = req.params;
      if (!notificationId) {
        return res.status(400).json({ success: false, error: 'ID de notificación es requerido.' });
      }
      const notification = await notificationService.markNotificationAsRead(notificationId);
      return res.status(200).json({ success: true, notification, message: 'Notificación marcada como leída.' });
    } catch (error) {
      console.error('Error en markNotificationAsRead:', error);
      return res.status(500).json({ success: false, error: error.message || 'Error al marcar la notificación como leída.' });
    }
  }

  async markAllNotificationsAsRead(req, res) {
    try {
      const { email } = req.body;
      const { daysOld = 30 } = req.body;
      if (!email) {
        return res.status(400).json({ success: false, error: 'Email es requerido.' });
      }
      const notifications = await notificationService.markAllNotificationsAsRead(email);
      return res.status(200).json({ success: true, notifications, message: 'Todas las notificaciones marcadas como leídas.' });
    } catch (error) {
      console.error('Error en markAllNotificationsAsRead:', error);
      return res.status(500).json({ success: false, error: error.message || 'Error al marcar todas las notificaciones como leídas.' });
    }
  }

  async deleteNotification(req, res) {
    try {
      const { notificationId } = req.params;
      if (!notificationId) {
        return res.status(400).json({ success: false, error: 'ID de notificación es requerido.' });
      }
      await notificationService.deleteNotification(notificationId);
      return res.status(200).json({ success: true, message: 'Notificación eliminada exitosamente.' });
    } catch (error) {
      console.error('Error en deleteNotification:', error);
      return res.status(500).json({ success: false, error: error.message || 'Error al eliminar la notificación.' });
    }
  }

  async sendNotification(req, res) {
    try {
      const { notificationId } = req.params;
      if (!notificationId) {
        return res.status(400).json({ success: false, error: 'ID de notificación es requerido.' });
      }
      const notification = await notificationService.sendNotification(notificationId);
      return res.status(200).json({ success: true, notification, message: 'Notificación enviada exitosamente.' });
    } catch (error) {
      console.error('Error en sendNotification:', error);
      return res.status(500).json({ success: false, error: error.message || 'Error al enviar la notificación.' });
    }
  }

  async archiveNotification(req, res) {
    try {
      const { notificationId } = req.params;
      if (!notificationId) {
        return res.status(400).json({ success: false, error: 'ID de notificación es requerido.' });
      }
      const notification = await notificationService.archiveNotification(notificationId);
      return res.status(200).json({ success: true, notification, message: 'Notificación archivada exitosamente.' });
    } catch (error) {
      console.error('Error en archiveNotification:', error);
      return res.status(500).json({ success: false, error: error.message || 'Error al archivar la notificación.' });
    }
  }
}


