import { useCallback, useRef, useState } from "react";

import { deliverCalculatorLead } from "@/services/deliverCalculatorLead";
import type { CalculatorLead } from "@/services/submitCalculatorLead";

export type LeadDelivery = {
  failed: boolean;
  send: (lead: CalculatorLead) => void;
  retry: () => void;
};

/** Verstuurt de aanvraag op de achtergrond; het resultaat wacht er nooit op. */
export function useLeadDelivery(): LeadDelivery {
  const [failed, setFailed] = useState(false);
  const current = useRef<CalculatorLead | null>(null);

  const send = useCallback((lead: CalculatorLead) => {
    current.current = lead;
    setFailed(false);
    void deliverCalculatorLead(lead).then((delivered) => {
      if (current.current === lead) setFailed(!delivered);
    });
  }, []);

  const retry = useCallback(() => {
    if (current.current) send(current.current);
  }, [send]);

  return { failed, send, retry };
}
