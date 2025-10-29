/**
 * Servicio para proporcionar consejos de fitness
 * Esto sigue el Principio de Responsabilidad Única al manejar solo operaciones de consejos de fitness
 */
export default class FitnessAdviceService {
  /**
   * Obtener consejos de nutrición
   * @returns {string} - Consejos de nutrición
   */
  getNutritionAdvice() {
    return `# Consejos de nutrición para fitness

- Consume proteínas de calidad en cada comida (carnes magras, pescado, huevos, legumbres)
- Incluye carbohidratos complejos como avena, arroz integral y batata
- No olvides las grasas saludables: aguacate, frutos secos, aceite de oliva
- Come al menos 5 porciones de frutas y verduras al día
- Planifica tus comidas con anticipación para evitar alimentos procesados
- Hidrátate adecuadamente (2 litros de agua al día como mínimo)
- Considera el timing nutricional: proteínas y carbohidratos después del entrenamiento
- Escucha a tu cuerpo y ajusta las porciones según tus necesidades

¿Quieres algún consejo específico sobre nutrición?`;
  }

  /**
   * Obtener consejos de entrenamiento
   * @returns {string} - Consejos de entrenamiento
   */
  getTrainingAdvice() {
    return `# Consejos para un entrenamiento efectivo

- Establece objetivos claros y realistas
- Incluye tanto entrenamiento de fuerza como cardiovascular
- Respeta los días de descanso (al menos 1-2 por semana)
- Aprende la técnica correcta antes de aumentar pesos
- Progresa gradualmente en intensidad y volumen
- Varía tus rutinas cada 4-6 semanas para evitar estancamientos
- Escucha a tu cuerpo y no ignores el dolor de lesión
- La consistencia es más importante que la perfección
- Considera trabajar con un entrenador personal para optimizar resultados

¿Te interesa algún tipo de entrenamiento en particular?`;
  }

  /**
   * Obtener consejos generales de fitness
   * @returns {string} - Consejos generales de fitness
   */
  getGeneralFitnessAdvice() {
    return `# Consejos generales para fitness

- Mantén una dieta balanceada con proteínas, carbohidratos complejos y grasas saludables
- Entrena regularmente, al menos 3-4 veces por semana
- Combina entrenamiento de fuerza y cardiovascular
- Prioriza la calidad del sueño (7-9 horas por noche)
- Hidrátate adecuadamente durante todo el día
- Establece objetivos específicos y medibles
- Lleva un registro de tus progresos
- Escucha a tu cuerpo y respeta los días de recuperación

¿Te gustaría saber más sobre nutrición, entrenamiento o descanso?`;
  }

  /**
   * Obtener consejos sobre 1RM
   * @returns {string} - Consejos sobre 1RM
   */
  getOneRepMaxAdvice() {
    return 'Puedo ayudarte a calcular tu 1RM. ¿Cuánto peso levantaste y cuántas repeticiones hiciste?';
  }
}
