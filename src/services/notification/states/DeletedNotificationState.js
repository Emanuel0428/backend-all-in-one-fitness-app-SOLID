import INotificationState from '../../../interfaces/notification/INotificationState.js';
import { ValidationError } from '../../../utils/errors.js';

/**
 * Estado DELETED - Notificación eliminada
 */
export default class DeletedNotificationState extends INotificationState {
  constructor(notificationRepository) {
    super();
    this.notificationRepository = notificationRepository;
  }

  async markAsRead(notification) {
    throw new ValidationError('No se puede marcar como leída una notificación eliminada');
  }

  async archive(notification) {
    throw new ValidationError('No se puede archivar una notificación eliminada');
  }

  async delete(notification) {
    throw new ValidationError('La notificación ya ha sido eliminada');
  }

  async send(notification) {
    throw new ValidationError('No se puede enviar una notificación eliminada');
  }

  getStateName() {
    return 'DELETED';
  }

  canTransitionTo(targetState) {
    // Una vez eliminada, no se puede cambiar de estado
    return false;
  }
}
