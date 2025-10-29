import { supabase } from '../../config/supabaseClient.js';
import ISubscriptionRepository from '../../interfaces/subscription/ISubscriptionRepository.js';
import { NotFoundError, ValidationError } from '../../utils/errors.js';

export default class SupabaseSubscriptionRepository extends ISubscriptionRepository {
  async getUserSubscription(email) {
    if (!email) throw new ValidationError('El correo es requerido');
    const { data, error } = await supabase
      .from('Inicio Sesion')
      .select('idusuario, Suscripcion')
      .eq('Correo', email)
      .single();
    if (error || !data) throw new NotFoundError('Usuario no encontrado');
    return data;
  }

  async upgradeSubscription(idusuario) {
    if (!idusuario || typeof idusuario !== 'number') {
      throw new ValidationError('El idusuario debe ser un número válido');
    }
    const { error } = await supabase
      .from('Inicio Sesion')
      .update({ Suscripcion: true })
      .eq('idusuario', idusuario);
    if (error) throw new Error('Error al actualizar la suscripción');
    return { message: 'Suscripción actualizada correctamente' };
  }
}


