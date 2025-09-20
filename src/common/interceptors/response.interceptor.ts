import { Injectable, NestInterceptor, ExecutionContext, CallHandler } from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { ResponseDto } from '../dto/response.dto';
import { ResponseBuilder } from '../utils/response.builder';
export interface StandardResponse<T = any> {
  success: boolean;
  message: string;
  data: T | T[];
  metadata?: Record<string, any>;
}

@Injectable()
export class StandardResponseInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<StandardResponse> {
    const ctx = context.switchToHttp();
    const res = ctx.getResponse();
    const req = ctx.getRequest();

    return next.handle().pipe(
      map((body: any) => {
        // Nếu handler đã trả đúng định dạng, giữ nguyên
        const looksStandard =
          body &&
          typeof body === 'object' &&
          'success' in body &&
          'message' in body &&
          'data' in body;

        if (looksStandard) {
          // Cho phép interceptor chèn thêm metadata từ req nếu có
          if (req?.locals?.responseMeta && typeof body === 'object') {
            body.metadata = {
              ...(body.metadata ?? {}),
              ...req.locals.responseMeta,
            };
          }
          // Gắn statusCode vào header nếu muốn
          if (typeof body.success === 'boolean') {
            res.statusCode = res.statusCode ?? (body.success ? 200 : 400);
          }
          return body;
        }

        // Nếu handler trả ra raw data, wrap lại
        const metadataFromReq =
          req?.locals?.responseMeta && typeof req.locals.responseMeta === 'object'
            ? req.locals.responseMeta
            : undefined;

        // Mặc định message rỗng, status theo res.statusCode hiện tại
        const wrapped: ResponseDto = new ResponseBuilder()
          .success(res.statusCode < 400)
          .message('')
          .metadata(metadataFromReq)
          .data(body)
          .build();

        return wrapped;
      }),
    );
  }
}
