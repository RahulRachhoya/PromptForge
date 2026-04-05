/**
 * Health Check Controller
 *
 * Provides health check endpoint for monitoring
 */

import { Controller, Get } from '@nestjs/common';

@Controller('health')
export class HealthController {
  @Get()
  check() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'promptforge-ai-backend',
      version: '1.0.0',
    };
  }
}
