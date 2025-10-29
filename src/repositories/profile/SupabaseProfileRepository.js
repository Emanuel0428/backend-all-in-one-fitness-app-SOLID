import IProfileRepository from '../../interfaces/profile/IProfileRepository.js';
import ProfileReadRepository from './ProfileReadRepository.js';
import ProfileWriteRepository from './ProfileWriteRepository.js';

export default class SupabaseProfileRepository extends IProfileRepository {
  constructor() {
    super();
    this.readRepo = new ProfileReadRepository();
    this.writeRepo = new ProfileWriteRepository();
  }

  async getUserProfile(idusuario) {
    return this.readRepo.getUserProfile(idusuario);
  }

  async createOrUpdateUserProfile(idusuario, profileFields) {
    return this.writeRepo.createOrUpdateUserProfile(idusuario, profileFields);
  }
}


