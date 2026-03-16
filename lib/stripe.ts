import Stripe from "stripe";

// Server-side Stripe client
export const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2023-10-16",
});

// Helper: create a checkout session for a single product
export async function createCheckoutSession({
  priceId,
  productName,
  successUrl,
  cancelUrl,
  customerEmail,
}: {
  priceId: string;
  productName: string;
  successUrl: string;
  cancelUrl: string;
  customerEmail?: string;
}) {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [{ price: priceId, quantity: 1 }],
    mode: "payment",
    success_url: successUrl,
    cancel_url: cancelUrl,
    customer_email: customerEmail,
    metadata: { productName },
  });
  return session;
}

// Helper: create a subscription checkout session
export async function createSubscriptionSession({
  priceId,
  successUrl,
  cancelUrl,
  customerEmail,
}: {
  priceId: string;
  successUrl: string;
  cancelUrl: string;
  customerEmail?: string;
}) {
  const session = await stripe.checkout.sessions.create({
    payment_method_types: ["card"],
    line_items: [{ price: priceId, quantity: 1 }],
    mode: "subscription",
    success_url: successUrl,
    cancel_url: cancelUrl,
    customer_email: customerEmail,
    subscription_data: {
      trial_period_days: 14,
    },
  });
  return session;
}
