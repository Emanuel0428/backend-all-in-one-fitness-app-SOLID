import NotificationService from './NotificationService.js';
import SupabaseNotificationRepository from '../../repositories/notification/SupabaseNotificationRepository.js';

export default class NotificationServiceFactory {
  static getNotificationService() {
    const repository = new SupabaseNotificationRepository();
    return new NotificationService(repository);
  }
}


