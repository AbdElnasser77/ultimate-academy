"use client";

import { useEffect, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import styles from "./Form.module.css";
import type { Words } from "./content";
import { settings } from "./settings";

type Values = Record<string, string>;

/** `check` returns a message for each field that is wrong, in the order of the fields. */
export function useForm(check: (values: Values) => Record<string, string | false | undefined>, submit: (values: Values) => Promise<void>) {
  const [errors, setErrors] = useState<Values>({});
  const [state, setState] = useState<"ready" | "sending" | "failed">("ready");

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (state === "sending") return;
    const form = event.currentTarget;
    const values = Object.fromEntries([...new FormData(form)].map(([name, value]) => [name, String(value).trim()]));
    const found = Object.fromEntries(Object.entries(check(values)).filter(([, message]) => message)) as Values;
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) return form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    setState("sending");
    try {
      await submit(values);
      setState("ready");
    } catch {
      setState("failed");
    }
  };

  // A message goes as soon as its field changes.
  const onInput = (event: FormEvent<HTMLFormElement>) => {
    const { name } = event.target as HTMLInputElement;
    if (errors[name]) setErrors(Object.fromEntries(Object.entries(errors).filter(([key]) => key !== name)));
  };

  // method="dialog" makes the browser's own submit do nothing. If someone presses the button before the script
  // has loaded, names and numbers never end up in the address bar.
  return { errors, state, props: { method: "dialog", noValidate: true, onSubmit, onInput } as const };
}

/** An email address, or a phone number of 8 to 15 digits, also in Arabic digits. */
export function isContact(value: string) {
  const plain = value.replace(/[٠-٩]/g, (digit) => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)));
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(plain) || (/^\+?[\d\s()-]+$/.test(plain) && /^\d{8,15}$/.test(plain.replace(/\D/g, "")));
}

interface FieldProps {
  name: string;
  label: string;
  error?: string;
  /** The word "optional", for fields that may stay empty. */
  optional?: string;
}

const describe = ({ name, error }: FieldProps) => ({
  name,
  "aria-invalid": Boolean(error),
  "aria-describedby": error ? `${name}-error` : undefined,
});

function Problem({ name, error }: { name: string; error?: string }) {
  return (
    error && (
      <span id={`${name}-error`} className={styles.error}>
        {error}
      </span>
    )
  );
}

function Field({ field, children }: { field: FieldProps; children: ReactNode }) {
  return (
    <div className={styles.field}>
      <label htmlFor={field.name}>
        {field.label} {field.optional && <small>({field.optional})</small>}
      </label>
      {children}
      <Problem {...field} />
    </div>
  );
}

export function Text({ autoComplete, contact, ...field }: FieldProps & { autoComplete?: string; contact?: boolean }) {
  return (
    <Field field={field}>
      {/* Numbers and addresses are written from left to right, also in Arabic. */}
      <input
        id={field.name}
        {...describe(field)}
        required={!field.optional}
        autoComplete={autoComplete}
        {...(contact && { dir: "ltr", className: styles.contact, autoCapitalize: "none", spellCheck: false })}
      />
    </Field>
  );
}

export function Area(field: FieldProps) {
  return (
    <Field field={field}>
      <textarea id={field.name} {...describe(field)} rows={3} />
    </Field>
  );
}

export function Select({ options, pick, ...field }: FieldProps & { options: string[]; pick: string }) {
  return (
    <Field field={field}>
      <select id={field.name} {...describe(field)} required={!field.optional} defaultValue="">
        <option value="">{pick}</option>
        {options.map((option) => (
          <option key={option}>{option}</option>
        ))}
      </select>
    </Field>
  );
}

interface ChoiceProps extends FieldProps {
  options: { value: string; label: string; note?: string }[];
  value: string;
  onChange: (value: string) => void;
  /** Where a title above already says the same. */
  hideLabel?: boolean;
}

export function Choice({ options, value, onChange, hideLabel, ...field }: ChoiceProps) {
  return (
    <fieldset className={styles.choice}>
      <legend className={hideLabel ? "hidden" : undefined}>{field.label}</legend>
      <div>
        {options.map((option) => (
          <label key={option.value}>
            <input type="radio" {...describe(field)} value={option.value} checked={value === option.value} onChange={() => onChange(option.value)} />
            <span>
              {option.label}
              {option.note && <small>{option.note}</small>}
            </span>
          </label>
        ))}
      </div>
      <Problem {...field} />
    </fieldset>
  );
}

export function Check(field: FieldProps) {
  return (
    <div className={styles.field}>
      <label className={styles.check}>
        <input type="checkbox" {...describe(field)} value="yes" />
        <span>{field.label}</span>
      </label>
      <Problem {...field} />
    </div>
  );
}

/** The button, and what happened if sending failed. */
export function Send({ label, state, words }: { label: string; state: "ready" | "sending" | "failed"; words: Words["form"] }) {
  return (
    <>
      <button type="submit" className="button" aria-disabled={state === "sending"}>
        {state === "sending" ? words.sending : label}
      </button>
      <p role="status" className={styles.error}>
        {state === "failed" && words.failed}
      </p>
      {settings.preview && <p className={styles.preview}>{words.preview}</p>}
    </>
  );
}

/** A title that takes over the keyboard focus when it appears, so screen readers read what is new. */
export function NewTitle({ children, as: Title = "h2", quiet }: { children: ReactNode; as?: "h2" | "h3"; quiet?: boolean }) {
  const title = useRef<HTMLHeadingElement>(null);
  // Next.js runs effects again after Back, and then the focus should stay where it was.
  const read = useRef(false);
  useEffect(() => {
    if (quiet || read.current) return;
    read.current = true;
    title.current?.focus();
  }, [quiet]);
  return (
    <Title ref={title} tabIndex={-1} className={styles.newTitle}>
      {children}
    </Title>
  );
}
