import { Controller, Get, Post, Headers, UnauthorizedException } from '@nestjs/common';
import { AppService } from './app.service';
import { AuthService } from './modules/auth/auth.service';

@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly authService: AuthService,
  ) {}

  @Get('health')
  getHealth() {
    return this.appService.getHealth();
  }

  @Get()
  getInfo() {
    return this.appService.getInfo();
  }

  /**
   * REST endpoint for token validation
   * Used by other microservices to validate JWT tokens
   */
  @Post('api/v1/auth/validate-token')
  async validateToken(@Headers('authorization') authHeader?: string) {
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Authorization token required');
    }

    const token = authHeader.substring(7);
    return this.authService.validateToken(token);
  }
}
