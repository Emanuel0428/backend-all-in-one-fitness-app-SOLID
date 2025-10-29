import IChatService from '../../interfaces/chat/IChatService.js';

/**
 * Implementación del Servicio de Chat
 */
export default class ChatService extends IChatService {
  /**
   * Constructor para ChatService
   * @param {Object} keywordExtractor - Servicio para extracción de palabras clave
   * @param {Object} conversationRepository - Repositorio para operaciones de conversación
   * @param {Object} aiQueryService - Servicio para consultas de IA
   * @param {Object} caloriesDataService - Servicio para operaciones de datos de calorías
   * @param {Object} waterDataService - Servicio para operaciones de datos de agua
   * @param {Object} routineDataService - Servicio para operaciones de datos de rutina
   * @param {Object} fitnessAdviceService - Servicio para operaciones de consejos de fitness
   */
  constructor(
    keywordExtractor,
    conversationRepository,
    aiQueryService,
    caloriesDataService,
    waterDataService,
    routineDataService,
    fitnessAdviceService
  ) {
    super();
    this.keywordExtractor = keywordExtractor;
    this.conversationRepository = conversationRepository;
    this.aiQueryService = aiQueryService;
    this.caloriesDataService = caloriesDataService;
    this.waterDataService = waterDataService;
    this.routineDataService = routineDataService;
    this.fitnessAdviceService = fitnessAdviceService;
  }

  /**
   * Procesar un mensaje de chat
   * @param {string} message - Mensaje del usuario
   * @param {number} idusuario - ID del usuario
   * @param {number} conversationId - ID de la conversación
   * @returns {Promise<string>} - Respuesta del bot
   */
  async processChatMessage(message, idusuario, conversationId) {
    console.log('processChatMessage - Iniciando con mensaje:', message, 'y idusuario:', idusuario, 'y conversationId:', conversationId);

    if (typeof idusuario !== 'number') {
      console.error('processChatMessage - idusuario no es un número:', idusuario);
      throw new Error('idusuario debe ser un número.');
    }

    if (typeof conversationId !== 'number') {
      console.error('processChatMessage - conversationId no es un número:', conversationId);
      throw new Error('conversationId debe ser un número.');
    }

    const lowerMessage = message.toLowerCase();
    console.log('processChatMessage - Mensaje en minúsculas:', lowerMessage);

    // Extraer la palabra clave del mensaje de chat
    const keyword = await this.keywordExtractor.extractKeyword(message);
    console.log('processChatMessage - Palabra clave extraída:', keyword);

    // Actualizar el título de la conversación en Supabase (base de datos)
    const newTitle = keyword !== 'general' ? `${keyword} Chat` : 'Nuevo Chat';
    console.log('processChatMessage - Nuevo título calculado:', newTitle);
    try {
      await this.conversationRepository.updateConversationTitle(conversationId, newTitle);
      console.log('processChatMessage - Título de conversación actualizado en Supabase:', newTitle);
    } catch (error) {
      console.error('processChatMessage - Error al actualizar el título en Supabase:', error.message);
    }

    let botResponse = '';

    if (lowerMessage.includes('calorías') || lowerMessage.includes('calorias')) {
      console.log('processChatMessage - Detectado mensaje sobre calorías, consultando a Open AI para análisis de contexto');
      const aiAnalysis = await this.aiQueryService.queryAI(message, 'analyze');
      console.log('processChatMessage - Análisis de Open AI:', aiAnalysis);

      if (aiAnalysis.action === 'fetchCalories') {
        console.log('processChatMessage - Open AI indica que se deben consultar datos de calorías');
        botResponse = await this.caloriesDataService.fetchCaloriesData(idusuario, message);
      } else if (aiAnalysis.action === 'general' && aiAnalysis.response) {
        console.log('processChatMessage - Open AI respondió directamente:', aiAnalysis.response);
        botResponse = aiAnalysis.response;
      } else {
        console.error('processChatMessage - Respuesta de Open AI no válida:', aiAnalysis);
        botResponse = 'Lo siento, no pude procesar tu pregunta correctamente. ¿En qué más te ayudo?';
      }
    } else if (lowerMessage.includes('agua') || lowerMessage.includes('hidratación') || lowerMessage.includes('hidratacion')) {
      console.log('processChatMessage - Detectado mensaje sobre hidratación');
      
      // Si es una consulta sobre consejos de hidratación (agua)
      if (lowerMessage.includes('consejo') || lowerMessage.includes('tip') || lowerMessage.includes('recomendación') || lowerMessage.includes('recomendacion') || lowerMessage.includes('como') || lowerMessage.includes('cómo')) {
        console.log('processChatMessage - Petición de consejos sobre hidratación');
        botResponse = this.waterDataService.getWaterAdvice();
      } else {
        // Si es una consulta sobre el registro de agua (consumo de agua)
        botResponse = await this.waterDataService.fetchWaterData(idusuario);
      }
    } else if (lowerMessage.includes('rutina') || lowerMessage.includes('ejercicios')) {
      console.log('processChatMessage - Detectado mensaje sobre rutinas');
      botResponse = await this.routineDataService.fetchRoutineData(idusuario);
    } else if (lowerMessage.includes('1rm') || lowerMessage.includes('repetición máxima')) {
      console.log('processChatMessage - Detectado mensaje sobre 1RM');
      console.log('processChatMessage - Respondiendo con instrucción para calcular 1RM');
      botResponse = this.fitnessAdviceService.getOneRepMaxAdvice();
    } else if (lowerMessage.includes('cómo puedo preparar') || lowerMessage.includes('preparar una receta')) {
      console.log('processChatMessage - Detectado mensaje sobre preparación de recetas');
      botResponse = await this.aiQueryService.queryAI(message);
    } else if (lowerMessage.includes('consejo') || lowerMessage.includes('tip')) {
      console.log('processChatMessage - Detectado mensaje sobre consejos de fitness');
      
      // Verificar si el consejo está relacionado con temas específicos (agua)
      if (lowerMessage.includes('agua') || lowerMessage.includes('hidrata')) {
        console.log('processChatMessage - Petición de consejos sobre hidratación');
        botResponse = this.waterDataService.getWaterAdvice();
      } else if (lowerMessage.includes('nutri') || lowerMessage.includes('aliment') || lowerMessage.includes('comer') || lowerMessage.includes('comida')) {
        console.log('processChatMessage - Petición de consejos sobre nutrición');
        botResponse = this.fitnessAdviceService.getNutritionAdvice();
      } else if (lowerMessage.includes('entrenar') || lowerMessage.includes('ejercicio') || lowerMessage.includes('rutina')) {
        console.log('processChatMessage - Petición de consejos sobre entrenamiento');
        botResponse = this.fitnessAdviceService.getTrainingAdvice();
      } else {
        console.log('processChatMessage - Respondiendo con consejo general de fitness');
        botResponse = this.fitnessAdviceService.getGeneralFitnessAdvice();
      }
    } else {
      console.log('processChatMessage - Ninguna condición específica cumplida, consultando a Open AI');
      botResponse = await this.aiQueryService.queryAI(message);
    }

    return botResponse;
  }
}
