import INotificationState from '../../../interfaces/notification/INotificationState.js';
import { ValidationError } from '../../../utils/errors.js';

/**
 * Estado SENT - Notificación enviada pero no leída
 */
export default class SentNotificationState extends INotificationState {
  constructor(notificationRepository) {
    super();
    this.notificationRepository = notificationRepository;
  }

  async markAsRead(notification) {
    const updatedNotification = await this.notificationRepository.markNotificationAsRead(notification.id);
    return {
      ...updatedNotification,
      state: 'READ'
    };
  }

  async archive(notification) {
    const updatedNotification = await this.notificationRepository.archiveNotification(notification.id);
    return {
      ...updatedNotification,
      state: 'ARCHIVED'
    };
  }

  async delete(notification) {
    return await this.notificationRepository.deleteNotification(notification.id);
  }

  async send(notification) {
    throw new ValidationError('La notificación ya ha sido enviada');
  }

  getStateName() {
    return 'SENT';
  }

  canTransitionTo(targetState) {
    const validTransitions = ['READ', 'ARCHIVED', 'DELETED'];
    return validTransitions.includes(targetState);
  }
}
