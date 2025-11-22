# Stripe Connect Escrow Flow for CRATE

## Overview
CRATE uses **Stripe Connect (Express)** to handle payments between Buyers (Beat Seekers) and Sellers (Producers).
To prevent fraud, we use a "hold and release" (Escrow) flow.

## The Flow

1.  **Onboarding**: Producers connect their Stripe account via `Stripe Connect`.
2.  **Purchase**: Buyer purchases a beat. Funds are captured by CRATE but **held** in the platform account (or destination account with a transfer delay).
3.  **Delivery**: System verifies file delivery (or instant access is granted).
4.  **Payout**: Funds are released to the Producer's Stripe account, minus the CRATE platform fee.

## Implementation Steps

### 1. Backend: Create Payment Intent
When a buyer clicks "Buy", call the backend to create a `PaymentIntent`.

```python
# backend/stripe_utils.py (Conceptual)
import stripe

stripe.api_key = "sk_test_..."

def create_payment_intent(amount_cents, producer_stripe_id, fee_cents):
    intent = stripe.PaymentIntent.create(
        amount=amount_cents,
        currency="usd",
        automatic_payment_methods={"enabled": True},
        application_fee_amount=fee_cents, # CRATE's cut
        transfer_data={
            "destination": producer_stripe_id, # The Producer
        },
        # CRITICAL: Manual capture for Escrow-like behavior if needed, 
        # OR use 'transfer_group' for separate transfers.
        # For simple digital goods, 'on_session' capture is usually fine 
        # if delivery is instant.
    )
    return intent.client_secret
```

### 2. Frontend: Stripe Elements
Use `@stripe/react-stripe-js` to render the payment form.

```tsx
// components/CheckoutForm.tsx
import { useStripe, useElements, PaymentElement } from '@stripe/react-stripe-js';

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();

  const handleSubmit = async (event) => {
    event.preventDefault();
    const result = await stripe.confirmPayment({
      elements,
      confirmParams: {
        return_url: "https://crate.fm/order/complete",
      },
    });
    // Handle error or success
  };

  return <form onSubmit={handleSubmit}><PaymentElement /><button>Pay</button></form>;
};
```

### 3. Webhooks: Fulfill Order
Listen for `payment_intent.succeeded` webhook.

```python
# backend/webhooks.py
@app.post("/webhook")
async def stripe_webhook(request: Request):
    payload = await request.body()
    sig_header = request.headers.get("stripe-signature")
    
    try:
        event = stripe.Webhook.construct_event(payload, sig_header, endpoint_secret)
    except:
        return 400

    if event["type"] == "payment_intent.succeeded":
        intent = event["data"]["object"]
        # 1. Grant access to the file in Supabase (create 'purchases' record)
        # 2. Email the user
        fulfill_order(intent)
        
    return {"status": "success"}
```

## Key Considerations
-   **Disputes**: Stripe Connect Express handles most dispute UI for producers.
-   **Refunds**: You can trigger refunds via API if the file is corrupted or undelivered.
-   **KYC**: Stripe handles "Know Your Customer" for producers during onboarding.
