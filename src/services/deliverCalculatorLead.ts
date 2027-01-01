import { submitCalculatorLead, type CalculatorLead } from "./submitCalculatorLead";

const RETRY_DELAYS_MS = [2000, 5000, 10000, 20000];
const pause = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms));

/**
 * Bezorgt de aanvraag terwijl de bezoeker zijn resultaat al ziet. Elke poging gebruikt dezelfde
 * referentie, dus Strilio bewaart de aanvraag nooit dubbel.
 */
export async function deliverCalculatorLead(
  lead: CalculatorLead,
  wait: (ms: number) => Promise<void> = pause,
): Promise<boolean> {
  for (let attempt = 0; ; attempt += 1) {
    try {
      await submitCalculatorLead(lead);
      return true;
    } catch {
      const delay = RETRY_DELAYS_MS[attempt];
      if (delay === undefined) return false;
      await wait(delay);
    }
  }
}
