import { supabase } from '../../config/supabaseClient.js';

export default class NotificationReadRepository {
  async getUserNotifications(idusuario, limit, offset) {
    const { data, error } = await supabase
      .from('user_notifications')
      .select('*')
      .eq('idusuario', idusuario)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);
    if (error) {
      throw new Error('Error al obtener las notificaciones.');
    }
    return data || [];
  }

  async getUnreadNotificationCount(idusuario) {
    const { count, error } = await supabase
      .from('user_notifications')
      .select('*', { count: 'exact', head: true })
      .eq('idusuario', idusuario)
      .eq('is_read', false);
    if (error) {
      throw new Error('Error al obtener el conteo de notificaciones no leídas.');
    }
    return count || 0;
  }

  async getNotificationById(notificationId) {
    const { data, error } = await supabase
      .from('user_notifications')
      .select('*')
      .eq('id', notificationId)
      .single();
    if (error) {
      throw new Error('Error al obtener la notificación.');
    }
    return data;
  }

  async getNotificationsByState(idusuario, state, limit, offset) {
    const { data, error } = await supabase
      .from('user_notifications')
      .select('*')
      .eq('idusuario', idusuario)
      .eq('state', state)
      .order('created_at', { ascending: false })
      .range(offset, offset + limit - 1);
    if (error) {
      throw new Error('Error al obtener las notificaciones por estado.');
    }
    return data || [];
  }
}


