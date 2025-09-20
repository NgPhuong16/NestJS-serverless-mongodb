import { createParamDecorator, ExecutionContext, SetMetadata } from '@nestjs/common';

export const RESPONSE_META_KEY = 'responseMeta';

// Decorator kiểu handler-level để set sẵn metadata tĩnh
export const SetResponseMeta = (meta: Record<string, any>) => SetMetadata(RESPONSE_META_KEY, meta);

// Param decorator để lấy/ghi meta động theo runtime nếu cần
export const ResponseMeta = createParamDecorator((_data: unknown, ctx: ExecutionContext) => {
  const request = ctx.switchToHttp().getRequest();
  if (!request.locals) request.locals = {};
  if (!request.locals.responseMeta) request.locals.responseMeta = {};
  return request.locals.responseMeta;
});

// Một guard/interceptor khác có thể hợp nhất metadata từ Reflector(RESPONSE_META_KEY) vào req.locals trước khi StandardResponseInterceptor chạy.
