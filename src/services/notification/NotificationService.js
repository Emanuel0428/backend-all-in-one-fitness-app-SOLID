import INotificationRepository from '../../interfaces/notification/INotificationRepository.js';
import NotificationStateManager from './NotificationStateManager.js';
import { getIdUsuarioByEmail } from '../../utils/helpers.js';

export default class NotificationService {
  /**
   * @param {INotificationRepository} notificationRepository
   */
  constructor(notificationRepository) {
    this.notificationRepository = notificationRepository;
    this.stateManager = new NotificationStateManager(notificationRepository);
  }

  async saveNotification(notificationData) {
    // Asegurar que la notificación se cree con estado PENDING
    const dataWithState = {
      ...notificationData,
      state: 'PENDING',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    return this.notificationRepository.saveNotification(dataWithState);
  }

  async getUserNotifications(email, limit = 10, offset = 0) {
    const idusuario = await getIdUsuarioByEmail(email);
    return this.notificationRepository.getUserNotifications(idusuario, limit, offset);
  }

  async markNotificationAsRead(notificationId) {
    // Obtener la notificación actual para verificar su estado
    const notification = await this.getNotificationById(notificationId);
    if (!notification) {
      throw new Error('Notificación no encontrada');
    }
    
    // Usar el state manager para cambiar el estado
    return await this.stateManager.changeState(notification, 'READ');
  }

  async markAllNotificationsAsRead(email) {
    const idusuario = await getIdUsuarioByEmail(email);
    return this.notificationRepository.markAllNotificationsAsRead(idusuario);
  }

  async deleteNotification(notificationId) {
    // Obtener la notificación actual para verificar su estado
    const notification = await this.getNotificationById(notificationId);
    if (!notification) {
      throw new Error('Notificación no encontrada');
    }
    
    // Usar el state manager para cambiar el estado
    return await this.stateManager.changeState(notification, 'DELETED');
  }

  async getUnreadNotificationCount(email) {
    const idusuario = await getIdUsuarioByEmail(email);
    return this.notificationRepository.getUnreadNotificationCount(idusuario);
  }

  async cleanupOldNotifications(email, daysOld = 30) {
    const idusuario = await getIdUsuarioByEmail(email);
    const cutoffDate = new Date();
    cutoffDate.setDate(cutoffDate.getDate() - daysOld);
    return this.notificationRepository.cleanupOldNotifications(idusuario, cutoffDate.toISOString());
  }

  /**
   * Enviar una notificación (cambiar de PENDING a SENT)
   * @param {string} notificationId - ID de la notificación
   * @returns {Promise<Object>} - Notificación actualizada
   */
  async sendNotification(notificationId) {
    const notification = await this.getNotificationById(notificationId);
    if (!notification) {
      throw new Error('Notificación no encontrada');
    }
    
    return await this.stateManager.changeState(notification, 'SENT');
  }

  /**
   * Archivar una notificación
   * @param {string} notificationId - ID de la notificación
   * @returns {Promise<Object>} - Notificación archivada
   */
  async archiveNotification(notificationId) {
    const notification = await this.getNotificationById(notificationId);
    if (!notification) {
      throw new Error('Notificación no encontrada');
    }
    
    return await this.stateManager.changeState(notification, 'ARCHIVED');
  }

  /**
   * Obtener una notificación por ID
   * @param {string} notificationId - ID de la notificación
   * @returns {Promise<Object>} - Notificación encontrada
   */
  async getNotificationById(notificationId) {
    // Necesitamos agregar este método al repositorio
    return await this.notificationRepository.getNotificationById(notificationId);
  }

  /**
   * Obtener el estado actual de una notificación
   * @param {string} notificationId - ID de la notificación
   * @returns {Promise<string>} - Estado actual
   */
  async getNotificationState(notificationId) {
    const notification = await this.getNotificationById(notificationId);
    if (!notification) {
      throw new Error('Notificación no encontrada');
    }
    
    const currentState = this.stateManager.getCurrentState(notification);
    return currentState.getStateName();
  }

  /**
   * Obtener todas las notificaciones por estado
   * @param {string} email - Email del usuario
   * @param {string} state - Estado de las notificaciones
   * @param {number} limit - Límite de resultados
   * @param {number} offset - Offset de resultados
   * @returns {Promise<Array>} - Lista de notificaciones
   */
  async getNotificationsByState(email, state, limit = 10, offset = 0) {
    const idusuario = await getIdUsuarioByEmail(email);
    return await this.notificationRepository.getNotificationsByState(idusuario, state, limit, offset);
  }
}


