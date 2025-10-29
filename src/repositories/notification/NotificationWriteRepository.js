import { supabase } from '../../config/supabaseClient.js';

export default class NotificationWriteRepository {
  async saveNotification(notificationData) {
    const { data, error } = await supabase
      .from('user_notifications')
      .insert([{ ...notificationData, created_at: new Date().toISOString(), updated_at: new Date().toISOString() }])
      .select();
    if (error) {
      throw new Error('Error al guardar la notificación.');
    }
    return data[0];
  }

  async markNotificationAsRead(notificationId) {
    const { data, error } = await supabase
      .from('user_notifications')
      .update({ is_read: true, updated_at: new Date().toISOString() })
      .eq('id', notificationId)
      .select();
    if (error) {
      throw new Error('Error al marcar la notificación como leída.');
    }
    return data[0];
  }

  async markAllNotificationsAsRead(idusuario) {
    const { data, error } = await supabase
      .from('user_notifications')
      .update({ is_read: true, updated_at: new Date().toISOString() })
      .eq('idusuario', idusuario)
      .eq('is_read', false)
      .select();
    if (error) {
      throw new Error('Error al marcar todas las notificaciones como leídas.');
    }
    return data || [];
  }

  async deleteNotification(notificationId) {
    const { error } = await supabase
      .from('user_notifications')
      .delete()
      .eq('id', notificationId);
    if (error) {
      throw new Error('Error al eliminar la notificación.');
    }
    return { success: true };
  }

  async cleanupOldNotifications(idusuario, cutoffIso) {
    const { error } = await supabase
      .from('user_notifications')
      .delete()
      .eq('idusuario', idusuario)
      .lt('created_at', cutoffIso);
    if (error) {
      throw new Error('Error al limpiar notificaciones antiguas.');
    }
    return { success: true };
  }

  async markNotificationAsSent(notificationId) {
    const { data, error } = await supabase
      .from('user_notifications')
      .update({ 
        state: 'SENT',
        sent_at: new Date().toISOString(), 
        updated_at: new Date().toISOString() 
      })
      .eq('id', notificationId)
      .select();
    if (error) {
      throw new Error('Error al marcar la notificación como enviada.');
    }
    return data[0];
  }

  async archiveNotification(notificationId) {
    const { data, error } = await supabase
      .from('user_notifications')
      .update({ 
        state: 'ARCHIVED',
        archived_at: new Date().toISOString(), 
        updated_at: new Date().toISOString() 
      })
      .eq('id', notificationId)
      .select();
    if (error) {
      throw new Error('Error al archivar la notificación.');
    }
    return data[0];
  }

  async updateNotificationState(notificationId, state, additionalData = {}) {
    const updateData = {
      state,
      updated_at: new Date().toISOString(),
      ...additionalData
    };

    const { data, error } = await supabase
      .from('user_notifications')
      .update(updateData)
      .eq('id', notificationId)
      .select();
    if (error) {
      throw new Error(`Error al actualizar el estado de la notificación a ${state}.`);
    }
    return data[0];
  }
}


