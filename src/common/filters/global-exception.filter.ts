import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';
import { Request, Response } from 'express';

@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  private HttpStatusCode = {
    [HttpStatus.CONTINUE]: 'CONTINUE',
    [HttpStatus.SWITCHING_PROTOCOLS]: 'SWITCHING_PROTOCOLS',
    [HttpStatus.PROCESSING]: 'PROCESSING',
    [HttpStatus.EARLYHINTS]: 'EARLYHINTS',
    [HttpStatus.OK]: 'OK',
    [HttpStatus.CREATED]: 'CREATED',
    [HttpStatus.ACCEPTED]: 'ACCEPTED',
    [HttpStatus.NON_AUTHORITATIVE_INFORMATION]: 'NON_AUTHORITATIVE_INFORMATION',
    [HttpStatus.NO_CONTENT]: 'NO_CONTENT',
    [HttpStatus.RESET_CONTENT]: 'RESET_CONTENT',
    [HttpStatus.PARTIAL_CONTENT]: 'PARTIAL_CONTENT',
    [HttpStatus.AMBIGUOUS]: 'AMBIGUOUS',
    [HttpStatus.MOVED_PERMANENTLY]: 'MOVED_PERMANENTLY',
    [HttpStatus.FOUND]: 'FOUND',
    [HttpStatus.SEE_OTHER]: 'SEE_OTHER',
    [HttpStatus.NOT_MODIFIED]: 'NOT_MODIFIED',
    [HttpStatus.TEMPORARY_REDIRECT]: 'TEMPORARY_REDIRECT',
    [HttpStatus.PERMANENT_REDIRECT]: 'PERMANENT_REDIRECT',
    [HttpStatus.BAD_REQUEST]: 'BAD_REQUEST',
    [HttpStatus.UNAUTHORIZED]: 'UNAUTHORIZED',
    [HttpStatus.PAYMENT_REQUIRED]: 'PAYMENT_REQUIRED',
    [HttpStatus.FORBIDDEN]: 'FORBIDDEN',
    [HttpStatus.NOT_FOUND]: 'NOT_FOUND',
    [HttpStatus.METHOD_NOT_ALLOWED]: 'METHOD_NOT_ALLOWED',
    [HttpStatus.NOT_ACCEPTABLE]: 'NOT_ACCEPTABLE',
    [HttpStatus.PROXY_AUTHENTICATION_REQUIRED]: 'PROXY_AUTHENTICATION_REQUIRED',
    [HttpStatus.REQUEST_TIMEOUT]: 'REQUEST_TIMEOUT',
    [HttpStatus.CONFLICT]: 'CONFLICT',
    [HttpStatus.GONE]: 'GONE',
    [HttpStatus.LENGTH_REQUIRED]: 'LENGTH_REQUIRED',
    [HttpStatus.PRECONDITION_FAILED]: 'PRECONDITION_FAILED',
    [HttpStatus.PAYLOAD_TOO_LARGE]: 'PAYLOAD_TOO_LARGE',
    [HttpStatus.URI_TOO_LONG]: 'URI_TOO_LONG',
    [HttpStatus.UNSUPPORTED_MEDIA_TYPE]: 'UNSUPPORTED_MEDIA_TYPE',
    [HttpStatus.REQUESTED_RANGE_NOT_SATISFIABLE]: 'REQUESTED_RANGE_NOT_SATISFIABLE',
    [HttpStatus.EXPECTATION_FAILED]: 'EXPECTATION_FAILED',
    [HttpStatus.I_AM_A_TEAPOT]: 'I_AM_A_TEAPOT',
    [HttpStatus.MISDIRECTED]: 'MISDIRECTED',
    [HttpStatus.UNPROCESSABLE_ENTITY]: 'UNPROCESSABLE_ENTITY',
    [HttpStatus.FAILED_DEPENDENCY]: 'FAILED_DEPENDENCY',
    [HttpStatus.PRECONDITION_REQUIRED]: 'PRECONDITION_REQUIRED',
    [HttpStatus.TOO_MANY_REQUESTS]: 'TOO_MANY_REQUESTS',
    [HttpStatus.INTERNAL_SERVER_ERROR]: 'INTERNAL_SERVER_ERROR',
    [HttpStatus.NOT_IMPLEMENTED]: 'NOT_IMPLEMENTED',
    [HttpStatus.BAD_GATEWAY]: 'BAD_GATEWAY',
    [HttpStatus.SERVICE_UNAVAILABLE]: 'SERVICE_UNAVAILABLE',
    [HttpStatus.GATEWAY_TIMEOUT]: 'GATEWAY_TIMEOUT',
    [HttpStatus.HTTP_VERSION_NOT_SUPPORTED]: 'HTTP_VERSION_NOT_SUPPORTED',
  };

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const res = ctx.getResponse<Response>();
    const req = ctx.getRequest<Request>();

    const isHttp = exception instanceof HttpException;
    // Default status
    const status = isHttp ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;

    // Map error code by error type
    const messageCode = this.HttpStatusCode[status];
    // Get message & details
    const { message, details } = this.extractMessageAndDetails(exception);
    // Normalize response
    const payload = {
      success: false,
      message: message ?? 'Error',
      messageCode,
      error: {
        details: details,
        path: req.url,
        timestamp: new Date().toISOString(),
      },
    };

    res.status(status).json(payload);
  }

  private extractMessageAndDetails(exception: unknown): {
    message: string;
    details?: string | string[] | Record<string, any>;
  } {
    if (exception instanceof HttpException) {
      const resp = exception.getResponse?.();
      // Nest can return string or object { message, error, statusCode }
      if (typeof resp === 'string') {
        return { message: resp, details: resp };
      }
      if (resp && typeof resp === 'object') {
        const r: any = resp;
        // If it's a validation error from ValidationPipe: message is an array
        if (Array.isArray(r.message)) {
          return {
            message: 'Validation Error',
            details: r.message,
          };
        }
        // Custom HttpException case
        const msg = r.message ?? r.error ?? 'Error';
        return { message: msg, details: msg };
      }
      // Fallback for HttpException
      return { message: exception.message, details: exception.message };
    }

    // Non-Http errors
    if (exception && typeof exception === 'object') {
      const anyEx = exception as any;
      const msg = anyEx.message ?? 'Internal server error';
      return { message: msg, details: anyEx.stack ?? msg };
    }

    return { message: 'Internal server error' };
  }
}
