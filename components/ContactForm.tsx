"use client";

import { useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { site } from "@/content/site";

type Field = "name" | "email" | "phone" | "type" | "message";
type Values = Record<Field, string>;
type Errors = Partial<Values>;

const order: Field[] = ["name", "email", "phone", "type", "message"];

function validate(values: Values): Errors {
  const errors: Errors = {};
  if (values.name.trim().length < 2) errors.name = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = "Enter an email address, such as name@example.com.";
  const digits = values.phone.replace(/\D/g, "").length;
  if (values.phone.trim() && (digits < 7 || digits > 15 || /[^\d\s()+.-]/.test(values.phone)))
    errors.phone = "Enter a phone number with 7 to 15 digits, or leave this empty.";
  if (!values.type) errors.type = "Choose a project type.";
  if (values.message.trim().length < 10) errors.message = "Tell us a little more, at least 10 characters.";
  return errors;
}

const input =
  "w-full border-b border-charcoal/45 bg-transparent py-2.5 text-[1.125rem] outline-none transition-colors placeholder:text-quiet focus:border-charcoal focus-visible:outline-2 focus-visible:outline-offset-2 aria-[invalid=true]:border-maroon";

export function ContactForm() {
  const { contact } = site;
  const [errors, setErrors] = useState<Errors>({});
  const [checked, setChecked] = useState(false);

  const read = (element: HTMLFormElement): Values => {
    const data = new FormData(element);
    return Object.fromEntries(order.map((key) => [key, String(data.get(key) ?? "")])) as Values;
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const found = validate(read(event.currentTarget));
    setErrors(found);
    const firstBad = order.find((key) => found[key]);
    if (firstBad) {
      setChecked(false);
      event.currentTarget.querySelector<HTMLElement>(`[name="${firstBad}"]`)?.focus();
      return;
    }

    // ┌──────────────────────────────────────────────────────────────────┐
    // │ TODO: SEND THE ENQUIRY.                                          │
    // │ Post read() to an email service or API route here, and show a    │
    // │ success message only after the server confirms it was received.  │
    // │ Until then the visitor is told that the form cannot send yet.    │
    // └──────────────────────────────────────────────────────────────────┘
    setChecked(true);
  };

  /** Once a field has an error, re-check it as the visitor types. */
  const recheck = (key: Field, element: HTMLFormElement | null) => {
    setChecked(false);
    if (element && errors[key]) setErrors({ ...errors, [key]: validate(read(element))[key] });
  };

  const props = (key: Field) => ({
    id: `contact-${key}`,
    name: key,
    onChange: (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
      recheck(key, event.currentTarget.form),
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `contact-${key}-error` : undefined,
    className: input,
  });

  return (
    <form onSubmit={submit} noValidate className="grid gap-x-2 gap-y-8 sm:grid-cols-2">
      <Row id="name" label="Name" error={errors.name}>
        <input type="text" autoComplete="name" required {...props("name")} />
      </Row>
      <Row id="email" label="Email" error={errors.email}>
        <input type="email" autoComplete="email" required {...props("email")} />
      </Row>
      <Row id="phone" label="Phone (optional)" error={errors.phone}>
        <input type="tel" autoComplete="tel" {...props("phone")} />
      </Row>
      <Row id="type" label="Project type" error={errors.type}>
        <select required defaultValue="" {...props("type")} className={`${input} h-[47px] rounded-none`}>
          <option value="" disabled>Choose one</option>
          {contact.projectTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>
      </Row>
      <Row id="message" label="Message" error={errors.message} wide>
        <textarea rows={4} required {...props("message")} className={`${input} resize-y`} />
      </Row>
      <div className="sm:col-span-2">
        <button
          type="submit"
          className="sub min-h-13 rounded-full bg-charcoal px-8 text-[17px] text-offwhite transition-colors duration-300 hover:bg-mustard hover:text-charcoal"
        >
          {contact.submit}
        </button>
        <div role="status" className="mt-5">
          {checked && (
            <p className="max-w-[52ch] border-l border-charcoal pl-4">
              {contact.notConnected}{" "}
              <a className="underline underline-offset-4" href={`mailto:${contact.email}`}>{contact.email}</a>,{" "}
              <a className="whitespace-nowrap underline underline-offset-4" href={`tel:${contact.phone.replace(/\s/g, "")}`}>{contact.phone}</a>
            </p>
          )}
        </div>
      </div>
    </form>
  );
}

function Row({ id, label, error, wide, children }: { id: Field; label: string; error?: string; wide?: boolean; children: ReactNode }) {
  return (
    <div className={wide ? "sm:col-span-2" : ""}>
      <label htmlFor={`contact-${id}`} className="sub block text-[17px]">{label}</label>
      {children}
      {error && (
        <p id={`contact-${id}-error`} className="mt-2 text-[16px] text-maroon">{error}</p>
      )}
    </div>
  );
}
