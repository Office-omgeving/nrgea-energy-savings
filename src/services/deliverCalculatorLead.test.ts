import { afterEach, expect, it, vi } from "vitest";
import { deliverCalculatorLead } from "./deliverCalculatorLead";
import type { CalculatorLead } from "./submitCalculatorLead";

const lead: CalculatorLead = {
  serviceId: "airco",
  contact: {
    firstName: "DRIES",
    lastName: "TEST",
    email: "dries.test@example.com",
    phone: "+32470123456",
    street: "Teststraat",
    houseNumber: "1",
    postalCode: "2000",
    city: "Antwerpen",
    message: "",
    consent: true,
  },
  answers: { rooms: 1 },
  result: { price: "indicatief" },
};
const confirmed = () => Response.json({ ok: true, reference: "r", submittedAt: "now" });
const wait = () => Promise.resolve();
const ids = (send: ReturnType<typeof vi.fn>) =>
  new Set(send.mock.calls.map((call) => JSON.parse(call[1].body).submissionId));

afterEach(() => vi.unstubAllGlobals());

it("levert de aanvraag alsnog af nadat de verbinding wegviel, met dezelfde referentie", async () => {
  const send = vi
    .fn()
    .mockRejectedValueOnce(new Error("network"))
    .mockResolvedValueOnce(Response.json({ ok: false }, { status: 503 }))
    .mockResolvedValueOnce(confirmed());
  vi.stubGlobal("fetch", send);
  expect(await deliverCalculatorLead(lead, wait)).toBe(true);
  expect(send).toHaveBeenCalledTimes(3);
  expect(ids(send).size).toBe(1);
});

it("meldt dat de aanvraag niet doorkwam als elke poging mislukt", async () => {
  const send = vi.fn().mockRejectedValue(new Error("network"));
  vi.stubGlobal("fetch", send);
  expect(await deliverCalculatorLead(lead, wait)).toBe(false);
  expect(send).toHaveBeenCalledTimes(5);
});

it("blijft verzenden als de bezoeker de pagina sluit", async () => {
  const send = vi.fn().mockResolvedValue(confirmed());
  vi.stubGlobal("fetch", send);
  await deliverCalculatorLead(lead, wait);
  expect(send.mock.calls[0]![1].keepalive).toBe(true);
});
