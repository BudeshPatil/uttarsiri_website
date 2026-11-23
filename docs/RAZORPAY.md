# Razorpay on the customer website

Online checkout uses Razorpay Checkout.js. **Secrets stay on the API** — see `../uttarsiri_nodejs/docs/RAZORPAY.md` for full setup.

## Website env

```env
NEXT_PUBLIC_API_URL=http://localhost:5004/api
# Optional fallback; `/payments/config` is preferred at runtime
NEXT_PUBLIC_RAZORPAY_KEY_ID=rzp_test_xxxxxxxx
```

Do **not** add `RAZORPAY_KEY_SECRET` or webhook secrets to the website.

## Flow

1. Customer places order → `POST /orders` (server calculates totals).
2. For UPI / card / net banking → backend creates a Razorpay order and returns checkout fields.
3. Website opens Razorpay Checkout (no card data touches our servers).
4. On success → `POST /payments/verify` (HMAC verified on API).
5. Webhooks also update `payment_status` for reliability.
6. COD remains available when `COD_ENABLED=true` on the API.

## Test checklist

- [ ] API has test `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET`
- [ ] Webhook pointed at `/api/payments/webhook` with matching secret
- [ ] Place COD order → pending payment, no Razorpay modal
- [ ] Place UPI/card order → Checkout opens → verify → order shows paid
- [ ] Dismiss Checkout → order remains unpaid; **Pay now** on order detail works
- [ ] Admin refund via `POST /api/payments/refund`
