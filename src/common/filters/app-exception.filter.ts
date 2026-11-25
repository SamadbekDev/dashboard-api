import { ArgumentsHost, Catch, HttpException, Logger } from '@nestjs/common';
import { BaseExceptionFilter } from '@nestjs/core';
import { STATUS_CODES } from 'http';

type HttpLikeError = Error & { status?: number; statusCode?: number };

/** 4xx status carried by errors thrown outside Nest (body-parser, multer, …). */
function clientErrorStatus(exception: unknown): number | null {
  if (!(exception instanceof Error)) return null;
  const { status, statusCode } = exception as HttpLikeError;
  const code = statusCode ?? status;
  return typeof code === 'number' && code >= 400 && code < 500 ? code : null;
}

/**
 * Nest logs every non-HttpException at ERROR level with a stack trace. That is
 * right for real bugs, but a client sending a body that is too large (413),
 * malformed JSON (400) or an unsupported media type (415) is not a server
 * fault and would otherwise flood the error log. Such errors are answered in
 * the usual Nest shape and logged as a one-line warning; everything else is
 * handled exactly as before.
 */
@Catch()
export class AppExceptionFilter extends BaseExceptionFilter {
  private readonly requestLogger = new Logger('HTTP');

  catch(exception: unknown, host: ArgumentsHost) {
    const status = clientErrorStatus(exception);
    if (status === null || exception instanceof HttpException) {
      return super.catch(exception, host);
    }

    const http = host.switchToHttp();
    const req = http.getRequest<{ method: string; url: string }>();
    this.requestLogger.warn(
      `${req.method} ${req.url} -> ${status} ${(exception as Error).message}`,
    );
    http
      .getResponse<{
        status: (code: number) => { json: (body: unknown) => void };
      }>()
      .status(status)
      .json({
        statusCode: status,
        message: (exception as Error).message,
        error: STATUS_CODES[status] ?? 'Error',
      });
  }
}
