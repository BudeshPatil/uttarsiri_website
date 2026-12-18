import type { CartItem } from "./commerce";

export type PreferredLanguage = "en" | "kn" | "hi";

export type CustomerUser = {
  user_id?: string;
  id?: string;
  name: string;
  email: string;
  phone?: string;
  role?: string;
  preferred_language?: PreferredLanguage | string;
  profile_image?: string | null;
};

export type AuthPayload = {
  user: CustomerUser;
  accessToken: string;
  refreshToken?: string;
};

export type RegisterInput = {
  name: string;
  email: string;
  phone: string;
  password: string;
  preferred_language?: PreferredLanguage;
  otp: string;
};

export type SendRegistrationOtpInput = {
  name: string;
  email: string;
  phone: string;
};

export type ProfileUpdateInput = {
  name?: string;
  phone?: string;
  preferred_language?: PreferredLanguage;
  profile_image?: string;
};

export type Address = {
  address_id: string;
  full_name: string;
  phone: string;
  house_number: string;
  street: string;
  area: string;
  city: string;
  state: string;
  pincode: string;
  delivery_instructions?: string;
  is_default?: boolean;
};

export type AddressInput = Omit<Address, "address_id">;

export type DeliveryOption = "standard" | "express";
export type PaymentMethod = "cod" | "upi" | "card" | "netbanking";

export type PaymentConfig = {
  currency: string;
  cod_enabled: boolean;
  online_enabled: boolean;
  razorpay_key_id?: string | null;
  payment_methods: PaymentMethod[];
};

export type PaymentCheckout = {
  payment_id?: string;
  order_id: string;
  order_number?: string;
  amount: number;
  amount_paise: number;
  currency: string;
  key_id: string;
  razorpay_order_id: string;
  payment_method?: string;
  status?: string;
  customer?: {
    name?: string;
    email?: string;
    contact?: string;
  };
  prefill_method?: string;
};

export type CartTotals = {
  subtotal: number;
  discount: number;
  delivery_charges: number;
  tax: number;
  total: number;
};

export type ServerCart = {
  items: CartItem[];
  totals: CartTotals;
  coupon_code?: string | null;
};

export type CheckoutQuote = {
  items: CartItem[];
  totals: CartTotals;
  coupon_code?: string | null;
  delivery_option?: DeliveryOption;
  payment_methods?: PaymentMethod[];
  payment_config?: Pick<PaymentConfig, "cod_enabled" | "online_enabled" | "currency">;
};

export type OrderItem = {
  variant_id?: string;
  product_id?: string;
  name: string;
  image?: string;
  unit_label?: string;
  unit_price: number;
  quantity: number;
  line_total: number;
};

export type Order = {
  order_id: string;
  order_number?: string;
  status: string;
  payment_status?: string;
  payment_method?: string;
  delivery_option?: string;
  items: OrderItem[];
  totals: CartTotals;
  coupon_code?: string | null;
  address?: Partial<Address> | null;
  created_at?: string;
  cancel_reason?: string;
};

export type PlaceOrderInput = {
  address_id: string;
  delivery_option?: DeliveryOption;
  payment_method?: PaymentMethod;
  language?: string;
  idempotency_key?: string;
};

export type PlaceOrderResult = {
  order: Order;
  payment?: PaymentCheckout | null;
  payment_error?: string;
};
