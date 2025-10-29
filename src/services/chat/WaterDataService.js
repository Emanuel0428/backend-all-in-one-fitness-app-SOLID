/**
 * Servicio para manejar datos de agua
 * Esto sigue el Principio de Responsabilidad Única al manejar solo operaciones de datos de agua
 */
export default class WaterDataService {
  /**
   * Constructor para WaterDataService
   * @param {Object} waterService - Servicio para operaciones de agua
   * @param {Object} userRepository - Repositorio para operaciones de usuario
   */
  constructor(waterService, userRepository) {
    this.waterService = waterService;
    this.userRepository = userRepository;
  }

  /**
   * Obtener consejos sobre agua
   * @returns {string} - Consejos sobre agua
   */
  getWaterAdvice() {
    return `# Consejos para una buena hidratación

- Bebe al menos 2 litros de agua al día (8 vasos aproximadamente)
- Aumenta la ingesta durante el ejercicio y en días calurosos
- El agua es la mejor opción, pero también cuentan infusiones y tés sin azúcar
- Lleva siempre una botella de agua contigo
- Establece recordatorios para beber agua regularmente
- Consume frutas y verduras con alto contenido de agua como sandía, pepino y apio
- Evita las bebidas azucaradas y limita el consumo de alcohol
- Observa el color de tu orina: debe ser amarillo claro, casi transparente

¿Necesitas más información sobre hidratación y ejercicio?`;
  }

  /**
   * Obtener datos de agua para un usuario
   * @param {number} idusuario - ID del usuario
   * @returns {Promise<string>} - Datos de agua formateados
   */
  async fetchWaterData(idusuario) {
    try {
      console.log('processChatMessage - Obteniendo email para el usuario');
      const email = await this.userRepository.getEmailByUserId(idusuario);
      
      const date = new Date().toISOString().split('T')[0];
      console.log('processChatMessage - Fecha actual para hidratación:', date);
      
      console.log('processChatMessage - Llamando a waterService.getWaterByUserAndDate');
      const waterData = await this.waterService.getWaterByUserAndDate({ email, date });
      console.log('processChatMessage - Resultado de waterService.getWaterByUserAndDate:', waterData);
      
      const totalWater = waterData?.aguasllenadas || 0;
      const bottleSize = waterData?.tamano_botella || 500;
      const totalMl = totalWater * bottleSize;
      
      console.log('processChatMessage - Total de agua calculado:', totalMl, 'ml');
      console.log('processChatMessage - Respondiendo con total de agua');
      return `Hoy has registrado ${totalMl} ml de agua. Se recomienda consumir al menos 2000 ml al día.`;
    } catch (error) {
      console.error('processChatMessage - Error al procesar hidratación:', error.message);
      return 'Lo siento, no pude obtener tu información de hidratación. ¿En qué más te ayudo?';
    }
  }
}
