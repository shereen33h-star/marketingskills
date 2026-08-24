import { PaymentProvider } from "./types";
import { createTranzilaProvider } from "./tranzila";
import { createMockProvider } from "./mock";

export function getPaymentProvider(): PaymentProvider {
  const provider = process.env.PAYMENT_PROVIDER ?? "mock";
  if (provider === "tranzila") return createTranzilaProvider();
  return createMockProvider();
}

export { getAppBaseUrl, getDiagnosisPriceIls, buildCallbackUrls } from "./config";
export * from "./types";
