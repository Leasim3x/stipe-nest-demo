import { Injectable } from '@nestjs/common';
import Stripe from 'stripe';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class StripeService {
  private stripe: Stripe;

  constructor(private configService: ConfigService) {    
    const stripeKey = this.configService.get<string>('STRIPE_SECRET_KEY');

    if(!stripeKey) {
        throw new Error('STRIPE_SECRET_KEY no esta definida en .env')
    }

    this.stripe = new Stripe(stripeKey, {
        apiVersion: '2025-10-29.clover',
    });

  }

  async createCustomer(email: string, name: string) {
    return await this.stripe.customers.create({
      email,
      name,
    });
  }
}
