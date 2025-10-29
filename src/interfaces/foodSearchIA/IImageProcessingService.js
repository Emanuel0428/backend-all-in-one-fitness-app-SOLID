/**
 * Interface para el Servicio de Procesamiento de Imágenes
 * Esto sigue el Principio de Segregación de Interfaces al definir métodos específicos
 * para el procesamiento de imágenes.
 */
export default class IImageProcessingService {
  /**
   * Convertir imagen a cadena base64
   * @param {Object} file - Archivo de imagen
   * @returns {string} - Imagen codificada en base64
   */
  imageToBase64(file) {
    throw new Error('Method not implemented');
  }
}
