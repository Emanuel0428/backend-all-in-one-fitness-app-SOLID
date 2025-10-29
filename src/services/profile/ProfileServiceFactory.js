import ProfileService from './ProfileService.js';
import SupabaseProfileRepository from '../../repositories/profile/SupabaseProfileRepository.js';

export default class ProfileServiceFactory {
  static getProfileService() {
    const repository = new SupabaseProfileRepository();
    return new ProfileService(repository);
  }
}


