import SubscriptionServiceFactory from '../../services/subscription/SubscriptionServiceFactory.js';
import { ValidationError } from '../../utils/errors.js';

const subscriptionService = SubscriptionServiceFactory.getSubscriptionService();

export default class SubscriptionMutationController {
  /** Actualizar la suscripción del usuario */
  async handleUpgradeSubscription(req, res) {
    const { idusuario } = req.body;
    if (!idusuario || typeof idusuario !== 'number') {
      return res.status(400).json({ error: 'El idusuario debe ser un número válido' });
    }
    try {
      const response = await subscriptionService.upgradeSubscription(idusuario);
      res.json(response);
    } catch (error) {
      console.error('Error al actualizar la suscripción:', error.message);
      const status = error instanceof ValidationError ? 400 : 500;
      res.status(status).json({ error: error.message || 'Error interno del servidor' });
    }
  }
}


