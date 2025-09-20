import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

import { User, UserSchema } from '@/collection-schemas/user.schema';
import { IsUserEmailExistsConstraint } from '@/common/decorators/is-user-email-exists.decorator';

import { UsersController } from './users.controller';
import { UsersService } from './users.service';
import { UserRepository } from '../../repositories/user.repository';

@Module({
  imports: [MongooseModule.forFeature([{ name: User.name, schema: UserSchema }])],
  providers: [UsersService, UserRepository, IsUserEmailExistsConstraint],
  exports: [UsersService],
  controllers: [UsersController],
})
export class UsersModule {}
