import INotificationState from '../../../interfaces/notification/INotificationState.js';
import { ValidationError } from '../../../utils/errors.js';

/**
 * Estado READ - Notificación leída
 */
export default class ReadNotificationState extends INotificationState {
  constructor(notificationRepository) {
    super();
    this.notificationRepository = notificationRepository;
  }

  async markAsRead(notification) {
    throw new ValidationError('La notificación ya ha sido marcada como leída');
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
    throw new ValidationError('No se puede reenviar una notificación que ya fue enviada');
  }

  getStateName() {
    return 'READ';
  }

  canTransitionTo(targetState) {
    const validTransitions = ['ARCHIVED', 'DELETED'];
    return validTransitions.includes(targetState);
  }
}
