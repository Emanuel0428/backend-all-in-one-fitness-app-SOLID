import ChatService from './ChatService.js';
import OpenAIKeywordExtractor from './OpenAIKeywordExtractor.js';
import OpenAIQueryService from './OpenAIQueryService.js';
import CaloriesDataService from './CaloriesDataService.js';
import WaterDataService from './WaterDataService.js';
import RoutineDataService from './RoutineDataService.js';
import FitnessAdviceService from './FitnessAdviceService.js';
import SupabaseConversationRepository from '../../repositories/chat/SupabaseConversationRepository.js';
import SupabaseUserRepository from '../../repositories/user/SupabaseUserRepository.js';
import FoodServiceFactory from '../food/FoodServiceFactory.js';
import WaterServiceFactory from '../water/WaterServiceFactory.js';

/**
 * Factoría para crear servicios de chat con dependencias
 * Esto sigue el Principio de Inversión de Dependencias al crear y inyectar dependencias
 */
export default class ChatServiceFactory {
  /**
   * Obtener una instancia del ChatService con sus dependencias
   * @returns {ChatService} - ChatService configurado
   */
  static getChatService() {
    const keywordExtractor = new OpenAIKeywordExtractor();
    const conversationRepository = new SupabaseConversationRepository();
    const aiQueryService = new OpenAIQueryService();
    const userRepository = new SupabaseUserRepository();
    const foodService = FoodServiceFactory.getFoodService();
    const waterService = WaterServiceFactory.getWaterService();
    const caloriesDataService = new CaloriesDataService(foodService, userRepository);
    const waterDataService = new WaterDataService(waterService, userRepository);
    const routineDataService = new RoutineDataService();
    const fitnessAdviceService = new FitnessAdviceService();
    
    return new ChatService(
      keywordExtractor,
      conversationRepository,
      aiQueryService,
      caloriesDataService,
      waterDataService,
      routineDataService,
      fitnessAdviceService
    );
  }
}
