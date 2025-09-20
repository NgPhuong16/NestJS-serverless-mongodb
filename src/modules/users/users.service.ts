import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import * as bcrypt from 'bcrypt';

import { normalizePagination, getPaginationInfo } from '@utils/pagination.util';

import { CreateUserDto, UpdateUserDto } from './dtos';
import { UserRoleEnum } from '../../collection-schemas/user.schema';
import { UserRepository } from '../../repositories/user.repository';

@Injectable()
export class UsersService {
  constructor(private readonly userRepository: UserRepository) {}

  async create(data: CreateUserDto) {
    const hashed = await bcrypt.hash(data.password, 10);
    const doc = {
      ...data,
      password: hashed,
    };
    const created = await this.userRepository.create(doc);
    return created.toJSON();
  }

  async findOneByEmail(email: string) {
    return await this.userRepository.findOneByEmail(email);
  }

  async findById(id: string) {
    return this.userRepository.findById({ id, opt: { lean: true, projection: { password: 0 } } });
  }

  async findAll(params: { page?: number; limit?: number }) {
    const { page, limit, skip } = normalizePagination({
      page: params.page,
      limit: params.limit,
    });

    const [items, total] = await Promise.all([
      this.userRepository.find({
        // filter: {
        //   role: UserRoleEnum.ADMIN,
        // },
        lean: true,
        projection: { password: 0 },
        options: {
          skip: skip,
          limit: limit,
        },
      }),
      this.userRepository.count(),
    ]);

    const metadata = getPaginationInfo({ limit, page, total });
    return {
      items,
      metadata,
    };
  }

  async update(id: string, data: Partial<UpdateUserDto>) {
    const existingUser = await this.userRepository.isExists(id);
    const isEmailExists = await this.userRepository.isEmailExists(data.email!, id);
    if (!existingUser) throw new NotFoundException('User not found');
    if (isEmailExists) throw new ConflictException('Email already exists');
    const updatedUser = await this.userRepository.update({ id, data });
    return updatedUser;
  }

  async delete(id: string) {
    const existingUser = await this.userRepository.isExists(id);
    if (!existingUser) throw new NotFoundException('User not found');
    const deletedUser = await this.userRepository.delete(id);
    return deletedUser;
  }
}
