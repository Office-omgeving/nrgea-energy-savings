import type { LeadDelivery } from "@/hooks/useLeadDelivery";
import { WarningNotice } from "./Notices";

export function LeadDeliveryNotice({ delivery }: { delivery: LeadDelivery }) {
  if (!delivery.failed) return null;
  return (
    <div role="alert">
      <WarningNotice>
        <p>
          Je berekening staat hieronder, maar je gegevens zijn nog niet bij Nrgea aangekomen.
          Controleer je internetverbinding en verstuur ze opnieuw.
        </p>
        <button
          type="button"
          onClick={delivery.retry}
          className="mt-3 inline-flex h-11 items-center justify-center rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground hover:opacity-90"
        >
          Opnieuw versturen
        </button>
      </WarningNotice>
    </div>
  );
}
