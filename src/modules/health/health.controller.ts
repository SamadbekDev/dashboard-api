import { Controller, Get, ServiceUnavailableException } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { SkipThrottle } from '@nestjs/throttler';
import { Connection } from 'mongoose';

/** mongoose `ConnectionStates.connected` */
const MONGO_CONNECTED = 1;

@Controller('api/health')
export class HealthController {
  constructor(@InjectConnection() private readonly connection: Connection) {}

  /**
   * Used by the CI deploy check and the Docker HEALTHCHECK: a running process
   * whose database is unreachable is not healthy, so this answers 503 then.
   */
  @SkipThrottle()
  @Get()
  check() {
    const body = { service: 'dashboard-backend' };
    if (this.connection.readyState !== MONGO_CONNECTED) {
      throw new ServiceUnavailableException({
        ...body,
        status: 'error',
        db: 'down',
      });
    }
    return { status: 'ok', ...body, db: 'up' };
  }
}
