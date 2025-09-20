import { BadRequestException, INestApplication, ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import bodyParser from 'body-parser';
import { useContainer, ValidationError } from 'class-validator';
import cookieParser from 'cookie-parser';
import helmet from 'helmet';

import { AppModule } from './app.module';

export function setupMiddleware(app: INestApplication) {
  const expressApp = app as NestExpressApplication;

  expressApp.use(
    helmet({
      contentSecurityPolicy: {
        useDefaults: false,
        directives: {
          defaultSrc: ["'none'"],
          connectSrc: ["'self'"],
          objectSrc: ["'none'"],
          frameAncestors: ["'none'"],
          upgradeInsecureRequests: [],
        },
      },
      xssFilter: true,
      noSniff: true,
      hidePoweredBy: true,
      frameguard: { action: 'deny' },
    }),
  );

  expressApp.use(bodyParser.json({ limit: '2048mb' }));
  expressApp.use(bodyParser.urlencoded({ limit: '2048mb', extended: true }));
  expressApp.use(cookieParser());
  expressApp.useGlobalPipes(
    new ValidationPipe({
      exceptionFactory: (errors: ValidationError[] = []) => {
        return new BadRequestException(
          errors.map((err) => ({
            field: err.property,
            error: Object.values(err.constraints || {}),
          })),
        );
      },
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
      validationError: { target: false },
    }),
  );
}

export async function createAppInstance() {
  const app = await NestFactory.create(AppModule, {
    logger: ['error', 'warn', 'log', 'debug', 'verbose', 'fatal'],
    bufferLogs: true,
  });
  const config = new DocumentBuilder()
    .setTitle('Attendance System API')
    .setDescription('The Attendance System API description')
    .setVersion('1.0')
    .addCookieAuth('access_token', {
      type: 'apiKey',
      in: 'cookie',
      name: 'access_token',
      description: 'JWT access token in cookie',
    })
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, document);
  useContainer(app.select(AppModule), { fallbackOnErrors: true });
  setupMiddleware(app);
  return app;
}
