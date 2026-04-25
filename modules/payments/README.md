// MercadoPago Integration Module
// Usage: Copy to your project and configure environment variables

export const MERCADOPAGO_CONFIG = {
  ACCESS_TOKEN: process.env.MERCADOPAGO_ACCESS_TOKEN!,
  PUBLIC_KEY: process.env.NEXT_PUBLIC_MERCADOPAGO_PUBLIC_KEY!,
  WEBHOOK_URL: process.env.MERCADOPAGO_WEBHOOK_URL!,
} as const;

export type MercadoPagoPaymentStatus = "approved" | "pending" | "rejected" | "refunded";

export interface MercadopagoPaymentData {
  id: string;
  status: MercadoPagoPaymentStatus;
  transaction_amount: number;
  description: string;
  payment_method_id: string;
  payer: { email: string };
}