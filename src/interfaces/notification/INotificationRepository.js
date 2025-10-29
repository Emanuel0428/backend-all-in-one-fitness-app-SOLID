export default class INotificationRepository {
  async saveNotification(notificationData) {
    throw new Error('Method not implemented');
  }

  async getUserNotifications(idusuario, limit, offset) {
    throw new Error('Method not implemented');
  }

  async markNotificationAsRead(notificationId) {
    throw new Error('Method not implemented');
  }

  async markAllNotificationsAsRead(idusuario) {
    throw new Error('Method not implemented');
  }

  async deleteNotification(notificationId) {
    throw new Error('Method not implemented');
  }

  async getUnreadNotificationCount(idusuario) {
    throw new Error('Method not implemented');
  }

  async cleanupOldNotifications(idusuario, cutoffIso) {
    throw new Error('Method not implemented');
  }

  async markNotificationAsSent(notificationId) {
    throw new Error('Method not implemented');
  }

  async archiveNotification(notificationId) {
    throw new Error('Method not implemented');
  }

  async updateNotificationState(notificationId, state, additionalData = {}) {
    throw new Error('Method not implemented');
  }

  async getNotificationById(notificationId) {
    throw new Error('Method not implemented');
  }

  async getNotificationsByState(idusuario, state, limit, offset) {
    throw new Error('Method not implemented');
  }
}


