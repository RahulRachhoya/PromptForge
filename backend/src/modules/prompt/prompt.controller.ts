/**
 * Prompt Controller
 *
 * Handles HTTP requests for prompt improvement
 */

import {
  Controller,
  Post,
  Body,
  ValidationPipe,
  HttpException,
  HttpStatus,
  Logger,
  Get,
} from '@nestjs/common';
import { PromptService } from './prompt.service';
import { ImprovePromptDto } from './dto/improve-prompt.dto';

@Controller('api/prompt')
export class PromptController {
  private readonly logger = new Logger(PromptController.name);

  constructor(private readonly promptService: PromptService) {}

  @Post('improve')
  async improvePrompt(@Body(ValidationPipe) dto: ImprovePromptDto) {
    try {
      this.logger.log('Received prompt improvement request');

      const result = await this.promptService.improvePrompt(dto.prompt);

      return {
        success: true,
        data: result,
      };
    } catch (error) {
      this.logger.error('Prompt improvement failed', error);

      throw new HttpException(
        {
          success: false,
          error: error.message || 'Failed to improve prompt',
        },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  @Get('health')
  healthCheck() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
    };
  }
}
