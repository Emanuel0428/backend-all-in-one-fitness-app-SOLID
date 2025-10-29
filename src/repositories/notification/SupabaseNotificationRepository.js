import INotificationRepository from '../../interfaces/notification/INotificationRepository.js';
import NotificationReadRepository from './NotificationReadRepository.js';
import NotificationWriteRepository from './NotificationWriteRepository.js';

export default class SupabaseNotificationRepository extends INotificationRepository {
  constructor() {
    super();
    this.readRepo = new NotificationReadRepository();
    this.writeRepo = new NotificationWriteRepository();
  }

  async saveNotification(notificationData) {
    return this.writeRepo.saveNotification(notificationData);
  }

  async getUserNotifications(idusuario, limit, offset) {
    return this.readRepo.getUserNotifications(idusuario, limit, offset);
  }

  async markNotificationAsRead(notificationId) {
    return this.writeRepo.markNotificationAsRead(notificationId);
  }

  async markAllNotificationsAsRead(idusuario) {
    return this.writeRepo.markAllNotificationsAsRead(idusuario);
  }

  async deleteNotification(notificationId) {
    return this.writeRepo.deleteNotification(notificationId);
  }

  async getUnreadNotificationCount(idusuario) {
    return this.readRepo.getUnreadNotificationCount(idusuario);
  }

  async cleanupOldNotifications(idusuario, cutoffIso) {
    return this.writeRepo.cleanupOldNotifications(idusuario, cutoffIso);
  }

  async markNotificationAsSent(notificationId) {
    return this.writeRepo.markNotificationAsSent(notificationId);
  }

  async archiveNotification(notificationId) {
    return this.writeRepo.archiveNotification(notificationId);
  }

  async updateNotificationState(notificationId, state, additionalData = {}) {
    return this.writeRepo.updateNotificationState(notificationId, state, additionalData);
  }

  async getNotificationById(notificationId) {
    return this.readRepo.getNotificationById(notificationId);
  }

  async getNotificationsByState(idusuario, state, limit, offset) {
    return this.readRepo.getNotificationsByState(idusuario, state, limit, offset);
  }
}


