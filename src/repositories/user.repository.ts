import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

import { UserDocument, User } from '@/collection-schemas/user.schema';

import { BaseRepository } from './base.repository';

@Injectable()
export class UserRepository extends BaseRepository<UserDocument> {
  constructor(@InjectModel(User.name) protected readonly userModel: Model<UserDocument>) {
    super(userModel);
  }

  async findOneByEmail(email: string): Promise<User | undefined> {
    return await this.userModel.findOne({ email }, {}, { lean: true });
  }

  async isEmailExists(email: string, excludeId?: string): Promise<boolean> {
    const exists = await this.userModel.exists({ email, _id: { $ne: excludeId } });
    return !!exists;
  }
}
