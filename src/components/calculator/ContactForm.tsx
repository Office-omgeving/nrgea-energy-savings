import { useId, useState } from "react";

import {
  citiesForPostalCode,
  normalizeContact,
  validateContact,
  type ContactErrors,
  type ContactFormValues,
} from "@/lib/contactValidation";
export type { ContactFormValues } from "@/lib/contactValidation";

const EMPTY: ContactFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  street: "",
  houseNumber: "",
  postalCode: "",
  city: "",
  message: "",
  consent: false,
};

function Field({
  label,
  value,
  onChange,
  error,
  type = "text",
  required,
  suggestions,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string | undefined;
  type?: string;
  required?: boolean;
  suggestions?: string[];
}) {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-foreground">
        {label}
        {required ? " *" : ""}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        list={suggestions?.length ? `${id}-options` : undefined}
        aria-describedby={error ? `${id}-error` : undefined}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={!!error}
        className="h-12 w-full rounded-xl border border-input bg-input-background px-4 text-sm text-foreground outline-none transition-colors focus:border-primary focus:bg-card focus:ring-2 focus:ring-ring/30"
      />
      {suggestions?.length ? (
        <datalist id={`${id}-options`}>
          {suggestions.map((value) => (
            <option key={value} value={value} />
          ))}
        </datalist>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-xs font-medium text-destructive">
          {error}
        </p>
      ) : null}
    </div>
  );
}

export function ContactForm({
  onSubmit,
}: {
  onSubmit: (values: ContactFormValues) => void;
}) {
  const [values, setValues] = useState<ContactFormValues>(EMPTY);
  const [errors, setErrors] = useState<ContactErrors>({});

  const set = (key: keyof ContactFormValues, value: string | boolean) =>
    setValues((prev) => ({ ...prev, [key]: value }));

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault();
        const next = validateContact(values);
        setErrors(next);
        if (Object.keys(next).length > 0) return;
        onSubmit(normalizeContact(values));
      }}
      className="space-y-4"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Field
          label="Voornaam"
          required
          value={values.firstName}
          error={errors.firstName}
          onChange={(v) => set("firstName", v)}
        />
        <Field
          label="Achternaam"
          required
          value={values.lastName}
          error={errors.lastName}
          onChange={(v) => set("lastName", v)}
        />
        <Field
          label="E-mail"
          type="email"
          required
          value={values.email}
          error={errors.email}
          onChange={(v) => set("email", v)}
        />
        <Field
          label="Telefoon"
          type="tel"
          required
          value={values.phone}
          error={errors.phone}
          onChange={(v) => set("phone", v)}
        />
        <Field
          label="Straat"
          required
          value={values.street}
          error={errors.street}
          onChange={(v) => set("street", v)}
        />
        <Field
          label="Huisnummer"
          required
          value={values.houseNumber}
          error={errors.houseNumber}
          onChange={(v) => set("houseNumber", v)}
        />
        <Field
          label="Postcode"
          required
          value={values.postalCode}
          error={errors.postalCode}
          onChange={(v) => set("postalCode", v)}
        />
        <Field
          label="Gemeente"
          suggestions={citiesForPostalCode(values.postalCode)}
          required
          value={values.city}
          error={errors.city}
          onChange={(v) => set("city", v)}
        />
      </div>

      <div>
        <label className="mb-1.5 block text-sm font-medium text-foreground">
          Bericht (optioneel)
        </label>
        <textarea
          value={values.message}
          onChange={(event) => set("message", event.target.value)}
          rows={3}
          className="w-full rounded-xl border border-input bg-input-background px-4 py-3 text-sm text-foreground outline-none transition-colors focus:border-primary focus:bg-card focus:ring-2 focus:ring-ring/30"
        />
      </div>

      <div>
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-foreground">
          <input
            type="checkbox"
            checked={values.consent}
            onChange={(event) => set("consent", event.target.checked)}
            className="mt-0.5 h-5 w-5 shrink-0 rounded border-input accent-[var(--color-primary)]"
          />
          <span>
            Ik ga akkoord dat Nrgea mij mag contacteren met informatie over mijn berekening en
            persoonlijk advies op maat. *
          </span>
        </label>
        {errors.consent ? (
          <p className="mt-1 text-xs font-medium text-destructive">{errors.consent}</p>
        ) : null}
      </div>

      <button
        type="submit"
        className="inline-flex h-12 w-full items-center justify-center rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 sm:w-auto"
      >
        Bekijk mijn resultaat
      </button>
    </form>
  );
}
