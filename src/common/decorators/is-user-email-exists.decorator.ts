import { Injectable } from '@nestjs/common';
import { registerDecorator, ValidationOptions } from 'class-validator';
import {
  ValidatorConstraint,
  ValidatorConstraintInterface,
  ValidationArguments,
} from 'class-validator';

import { UsersService } from '@/modules/users/users.service';

@Injectable()
@ValidatorConstraint({ async: true })
export class IsUserEmailExistsConstraint implements ValidatorConstraintInterface {
  constructor(private readonly userService: UsersService) {}
  async validate(value: any, _args: ValidationArguments): Promise<boolean> {
    const entity = await this.userService.findOneByEmail(value);
    return !entity;
  }

  defaultMessage(args: ValidationArguments): string {
    return `${args.property} with value ${args.value} already exists`;
  }
}

export function IsUserEmailExists(validationOptions?: ValidationOptions) {
  return function (object: object, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName,
      options: validationOptions,
      validator: IsUserEmailExistsConstraint,
    });
  };
}
