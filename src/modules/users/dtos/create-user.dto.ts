import { IsBoolean, IsEmail, IsEnum, IsNotEmpty, IsString, Matches } from 'class-validator';

import { UserRoleEnum } from '@/collection-schemas/user.schema';
import { IsUserEmailExists } from '@/common/decorators/is-user-email-exists.decorator';
import { PASSWORD_REGEX } from '@/utils/constants';

export class CreateUserDto {
  @IsNotEmpty({ message: 'Email should not be empty' })
  @IsEmail({}, { message: 'Invalid email format' })
  @IsUserEmailExists()
  email: string;

  @IsNotEmpty({ message: 'Password should not be empty' })
  @Matches(PASSWORD_REGEX, {
    message:
      'Password must be at least 8 characters long and include lowercase, uppercase, number, and special character',
  })
  password: string;

  @IsNotEmpty({ message: 'Name should not be empty' })
  @IsString()
  name: string;

  @IsNotEmpty({ message: 'Role should not be empty' })
  @IsEnum(UserRoleEnum, { message: 'Role must be one of: employee, manager, admin' })
  role: UserRoleEnum;

  @IsNotEmpty({ message: 'Department should not be empty' })
  @IsString()
  department: string;

  @IsNotEmpty({ message: 'Position should not be empty' })
  @IsString()
  position: string;

  @IsNotEmpty({ message: 'isActive should not be empty' })
  @IsBoolean()
  isActive: boolean;
}
