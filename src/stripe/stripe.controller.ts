import { Controller, Post, Body } from '@nestjs/common';
import { StripeService } from './stripe.service';

@Controller('stripe')
export class StripeController {
  constructor(private readonly stripeService: StripeService) {}

  // Endpoint para crear un cliente
  @Post('create-customer')
  async createCustomer(
    @Body() body: { email: string; name: string }
  ) {
    const { email, name } = body;
    return await this.stripeService.createCustomer(email, name);
  }
}
