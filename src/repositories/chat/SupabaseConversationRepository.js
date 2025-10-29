import { supabase } from '../../config/supabaseClient.js';
import IConversationRepository from '../../interfaces/chat/IConversationRepository.js';

export default class SupabaseConversationRepository extends IConversationRepository {
  async updateConversationTitle(conversationId, title) {
    const { error } = await supabase
      .from('Conversaciones')
      .update({ titulo: title })
      .eq('id_conversacion', conversationId);
    if (error) {
      throw new Error(`Error al actualizar el título de la conversación: ${error.message}`);
    }
  }
}


