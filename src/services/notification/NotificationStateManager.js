import INotificationStateManager from '../../interfaces/notification/INotificationStateManager.js';
import PendingNotificationState from './states/PendingNotificationState.js';
import SentNotificationState from './states/SentNotificationState.js';
import ReadNotificationState from './states/ReadNotificationState.js';
import ArchivedNotificationState from './states/ArchivedNotificationState.js';
import DeletedNotificationState from './states/DeletedNotificationState.js';
import { ValidationError } from '../../utils/errors.js';

/**
 * Gestor de estados para notificaciones
 */
export default class NotificationStateManager extends INotificationStateManager {
  constructor(notificationRepository) {
    super();
    this.notificationRepository = notificationRepository;
    this.states = {
      PENDING: new PendingNotificationState(notificationRepository),
      SENT: new SentNotificationState(notificationRepository),
      READ: new ReadNotificationState(notificationRepository),
      ARCHIVED: new ArchivedNotificationState(notificationRepository),
      DELETED: new DeletedNotificationState(notificationRepository)
    };
  }

  async changeState(notification, newState) {
    const currentState = this.getCurrentState(notification);
    
    if (!this.isValidTransition(currentState.getStateName(), newState)) {
      throw new ValidationError(
        `No se puede cambiar de estado ${currentState.getStateName()} a ${newState}`
      );
    }

    const targetState = this.states[newState];
    if (!targetState) {
      throw new ValidationError(`Estado ${newState} no válido`);
    }

    // Ejecutar la acción correspondiente según el estado destino
    let result;
    switch (newState) {
      case 'SENT':
        result = await currentState.send(notification);
        break;
      case 'READ':
        result = await currentState.markAsRead(notification);
        break;
      case 'ARCHIVED':
        result = await currentState.archive(notification);
        break;
      case 'DELETED':
        result = await currentState.delete(notification);
        break;
      default:
        throw new ValidationError(`Acción no soportada para el estado ${newState}`);
    }

    return result;
  }

  getCurrentState(notification) {
    const stateName = notification.state || 'PENDING';
    return this.states[stateName] || this.states.PENDING;
  }

  isValidTransition(currentState, targetState) {
    const currentStateInstance = this.states[currentState];
    if (!currentStateInstance) {
      return false;
    }
    return currentStateInstance.canTransitionTo(targetState);
  }

  getAvailableStates() {
    return Object.keys(this.states);
  }

  /**
   * Obtener el estado por nombre
   * @param {string} stateName - Nombre del estado
   * @returns {INotificationState} - Instancia del estado
   */
  getStateByName(stateName) {
    return this.states[stateName];
  }
}
