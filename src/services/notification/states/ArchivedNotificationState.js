import INotificationState from '../../../interfaces/notification/INotificationState.js';
import { ValidationError } from '../../../utils/errors.js';

/**
 * Estado ARCHIVED - Notificación archivada
 */
export default class ArchivedNotificationState extends INotificationState {
  constructor(notificationRepository) {
    super();
    this.notificationRepository = notificationRepository;
  }

  async markAsRead(notification) {
    throw new ValidationError('No se puede marcar como leída una notificación archivada');
  }

  async archive(notification) {
    throw new ValidationError('La notificación ya está archivada');
  }

  async delete(notification) {
    return await this.notificationRepository.deleteNotification(notification.id);
  }

  async send(notification) {
    throw new ValidationError('No se puede reenviar una notificación archivada');
  }

  getStateName() {
    return 'ARCHIVED';
  }

  canTransitionTo(targetState) {
    const validTransitions = ['DELETED'];
    return validTransitions.includes(targetState);
  }
}
