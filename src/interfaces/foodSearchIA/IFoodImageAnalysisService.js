/**
 * Interface para el Servicio de Análisis de Imágenes de Alimentos
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * para el análisis de imágenes de alimentos.
 */
export default class IFoodImageAnalysisService {
  /**
   * Analizar imagen de alimento para obtener información nutricional
   * @param {Object} file - Archivo de imagen subido
   * @returns {Promise<Object>} - Información nutricional del alimento
   */
  async analyzeFoodImage(file) {
    throw new Error('Method not implemented');
  }
}
