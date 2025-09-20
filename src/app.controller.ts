import { Controller, Get } from '@nestjs/common';

import { ResponseBuilder } from './common/utils/response.builder';

@Controller('app')
export class AppController {
  @Get()
  check() {
    return ResponseBuilder.ok(null, 'Service is up and running');
  }
}
