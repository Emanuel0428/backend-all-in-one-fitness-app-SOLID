import IImageProcessingService from '../../interfaces/foodSearchIA/IImageProcessingService.js';

/**
 * Implementación del Servicio de Procesamiento de Imágenes
 */
export default class ImageProcessingService extends IImageProcessingService {
  /**
   * Convertir imagen a cadena base64
   * @param {Object} file - Archivo de imagen
   * @returns {string} - Imagen codificada en base64
   */
  imageToBase64(file) {
    try {
      if (!file.buffer) {
        throw new Error("El archivo proporcionado no contiene un buffer válido");
      }

      const base64 = file.buffer.toString("base64");
      return `data:${file.mimetype};base64,${base64}`;
    } catch (error) {
      throw new Error("Error al convertir la imagen a base64: " + error.message);
    }
  }
}
