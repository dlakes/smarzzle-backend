import { IsString, IsOptional, IsBoolean } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class WebhookPayloadDto {
  @ApiPropertyOptional({
    description: 'Event type',
    example: 'charge.success',
  })
  @IsOptional()
  event?: string;

  @ApiPropertyOptional({
    description: 'Event data object containing details of the charge',
    example: {
      id: 4858544851,
      domain: 'test',
      status: 'success',
      reference: 'payment_1744216625564',
      amount: 7500000,
      message: null,
      gateway_response: 'Successful',
      paid_at: '2025-04-09T16:37:16.000Z',
      created_at: '2025-04-09T16:37:10.000Z',
      channel: 'card',
      currency: 'NGN',
      ip_address: '102.220.173.58',
      metadata: {
        purpose: 'subscription_plan',
        subscriptionPlanId: '6d789c6c-1479-4ebb-864c-1c2e45881a99',
        businessId: '191247ed-cf33-4b7d-8dea-f9fe59f9cf80',
        email: 'iamweezykon+8080@gmail.com',
        amount: 75000,
        billingCycle: 'quarterly',
        custom_fields: [],
        referrer: 'http://localhost:5001/dashboard/settings',
      },
      fees_breakdown: null,
      log: null,
      fees: 122500,
      fees_split: null,
      authorization: {
        authorization_code: 'AUTH_z0w7gybu9r',
        bin: '408408',
        last4: '4081',
        exp_month: '12',
        exp_year: '2030',
        channel: 'card',
        card_type: 'visa ',
        bank: 'TEST BANK',
        country_code: 'NG',
        brand: 'visa',
        reusable: true,
        signature: 'SIG_RNXUutkVMrrRr31wJoZn',
        account_name: null,
        receiver_bank_account_number: null,
        receiver_bank: null,
      },
      customer: {
        id: 260626885,
        first_name: null,
        last_name: null,
        email: 'iamweezykon+8080@gmail.com',
        customer_code: 'CUS_6d4h4e9ngua7ews',
        phone: null,
        metadata: null,
        risk_action: 'default',
        international_format_phone: null,
      },
      plan: {},
      subaccount: {},
      split: {},
      order_id: null,
      paidAt: '2025-04-09T16:37:16.000Z',
      requested_amount: 7500000,
      pos_transaction_data: null,
      source: {
        type: 'web',
        source: 'checkout',
        entry_point: 'request_inline',
        identifier: null,
      },
    },
    required: false,
  })
  @IsOptional()
  data?: Record<string, any>;
}
