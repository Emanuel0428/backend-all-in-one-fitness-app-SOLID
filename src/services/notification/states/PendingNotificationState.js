import INotificationState from '../../../interfaces/notification/INotificationState.js';
import { ValidationError } from '../../../utils/errors.js';

/**
 * Estado PENDING - Notificación creada pero no enviada
 */
export default class PendingNotificationState extends INotificationState {
  constructor(notificationRepository) {
    super();
    this.notificationRepository = notificationRepository;
  }

  async markAsRead(notification) {
    throw new ValidationError('No se puede marcar como leída una notificación que no ha sido enviada');
  }

  async archive(notification) {
    throw new ValidationError('No se puede archivar una notificación que no ha sido enviada');
  }

  async delete(notification) {
    return await this.notificationRepository.deleteNotification(notification.id);
  }

  async send(notification) {
    const updatedNotification = await this.notificationRepository.markNotificationAsSent(notification.id);
    return {
      ...updatedNotification,
      state: 'SENT'
    };
  }

  getStateName() {
    return 'PENDING';
  }

  canTransitionTo(targetState) {
    const validTransitions = ['SENT', 'DELETED'];
    return validTransitions.includes(targetState);
  }
}
