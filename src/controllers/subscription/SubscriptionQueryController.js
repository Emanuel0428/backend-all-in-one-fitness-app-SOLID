import SubscriptionServiceFactory from '../../services/subscription/SubscriptionServiceFactory.js';
import { NotFoundError, ValidationError } from '../../utils/errors.js';

const subscriptionService = SubscriptionServiceFactory.getSubscriptionService();

export default class SubscriptionQueryController {
  /** Obtener estado de la suscripción del usuario */
  async handleGetUserSubscription(req, res) {
    const { email } = req.query;
    if (!email) {
      return res.status(400).json({ error: 'El correo es requerido' });
    }
    try {
      const data = await subscriptionService.getUserSubscription(email);
      res.json(data);
    } catch (error) {
      console.error('Error al obtener la suscripción del usuario:', error.message);
      const status = error instanceof NotFoundError ? 404 : 500;
      res.status(status).json({ error: error.message || 'Error interno del servidor' });
    }
  }
}


