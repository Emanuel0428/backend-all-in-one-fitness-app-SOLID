import IAuthProvider from '../../interfaces/auth/IAuthProvider.js';
import { getSupabaseClient } from '../../config/supabaseClient.js';

/**
 * Implementación de Supabase para IAuthProvider
 */
export default class SupabaseAuthProvider extends IAuthProvider {
  constructor() {
    super();
    this.client = getSupabaseClient();
  }

  async signUp({ email, password, metadata = {}, emailRedirectTo }) {
    const { data, error } = await this.client.auth.signUp({
      email,
      password,
      options: { data: metadata, emailRedirectTo },
    });

    if (error) {
      throw new Error(error.message);
    }

    return { userId: data.user.id };
  }

  async signInWithPassword({ email, password }) {
    const { data, error } = await this.client.auth.signInWithPassword({ email, password });
    if (error) {
      throw new Error(error.message);
    }
    return { accessToken: data.session.access_token };
  }

  async resetPasswordForEmail(email, redirectTo) {
    const { error } = await this.client.auth.resetPasswordForEmail(email, { redirectTo });
    if (error) {
      throw new Error(error.message);
    }
  }

  async signOut(params = {}) {
    const { error } = await this.client.auth.signOut(params);
    if (error) {
      throw new Error(error.message);
    }
  }
}


