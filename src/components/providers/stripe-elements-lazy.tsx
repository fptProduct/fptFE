import { Elements } from "@stripe/react-stripe-js";
import { loadStripe, Stripe } from "@stripe/stripe-js";

let stripePromise: Promise<Stripe | null> | null = null;

function getStripePromise() {
  if (!stripePromise && import.meta.env.VITE_STRIPE_PUBLIC_KEY) {
    stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLIC_KEY);
  }
  return stripePromise;
}

export function StripeElementsLazy({
  children,
}: {
  children: React.ReactNode;
}) {
  const promise = getStripePromise();
  // if (!promise) return <>{children}</>;
  return (
    <Elements stripe={promise} options={{ locale: "fr" }}>
      {children}
    </Elements>
  );
}
