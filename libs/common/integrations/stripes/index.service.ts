import Stripe from 'stripe';
import * as dotenv from 'dotenv';
dotenv.config();

const stripe = new Stripe(
  process.env.STRIPE_SK!,
  //{apiVersion: '2023-10-16'}
);

export const createUser = async (name, email) => {
  const customer = await stripe.customers.create({
    email,
    name,
  });

  //save customer.id
  return customer;
};

export const createAddCardSession = async (
  customerId: string,
  redirectUrl: string,
) => {
  const session = await stripe.checkout.sessions.create({
    mode: 'setup', // 🔑 NO PAYMENT
    customer: customerId,
    payment_method_types: ['card'],
    success_url: `${redirectUrl}?status=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${redirectUrl}?status=cancel`,
  });

  return session;
};

export const createCheckoutSession = async (
  customerId: string,
  email: string,
  name: string,
  amount: number,
  redirectUrl: string,
  orderId: string,
) => {
  const session = await stripe.checkout.sessions.create({
    customer: customerId,
    //customer_email: email,
    mode: 'payment',
    payment_method_types: ['card'],
    payment_intent_data: {
      setup_future_usage: 'off_session',
      metadata: {
        order_id: orderId,
      },
    },

    success_url: `${redirectUrl}?status=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${redirectUrl}?status=cancel`,

    line_items: [
      {
        price_data: {
          currency: 'usd',
          product_data: { name },
          unit_amount: amount * 100,
        },
        quantity: 1,
      },
    ],
  });

  return session;
};

export const authorizePayment = async (
  customerId: string,
  paymentMethodId: string,
  amount: number,
  orderId: string,
) => {
  const amountInCent = Math.round(amount * 100);
  const paymentIntent = await stripe.paymentIntents.create({
    amount: amountInCent,
    currency: 'usd',
    customer: customerId,
    payment_method: paymentMethodId,
    capture_method: 'manual', // 🔑 THIS CREATES A HOLD
    confirm: true,
    off_session: true,
    metadata: {
      order_id: orderId,
    },
  });

  return paymentIntent;
};

export const verifySession = async (sessionId: string) => {
  const session = await stripe.checkout.sessions.retrieve(sessionId, {
    expand: ['payment_intent'],
  });

  if (session.payment_status !== 'paid') {
    throw new Error('Payment not completed');
  }

  return session;
};

export const capturePayment = async (paymentIntentId: string) => {
  return await stripe.paymentIntents.capture(paymentIntentId);
};
