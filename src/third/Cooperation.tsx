"use client";

import { useState } from "react";
import { Fill } from "./Fill";
import styles from "./Form.module.css";
import type { Words } from "./content";
import { Area, isContact, NewTitle, Select, Send, Text, useForm } from "./form";
import { send } from "./send";
import { settings } from "./settings";

export function Cooperation({ partners, form }: { partners: Words["partners"]; form: Words["form"] }) {
  const [done, setDone] = useState<Record<string, string> | null>(null);
  const { errors, state, props } = useForm(
    ({ organisation, type, name, contact }) => ({
      organisation: !organisation && form.required,
      type: !type && form.pickError,
      name: !name && form.required,
      contact: !isContact(contact) && form.contactError,
    }),
    async ({ organisation, type, name, contact, message }) => {
      await send({ kind: "cooperation", organisation, type, name, contact, message });
      setDone({ name, contact });
    },
  );

  if (done) {
    return (
      <div className={styles.done}>
        <NewTitle as="h3">{partners.done.title}</NewTitle>
        <p>
          <Fill text={partners.done.body} values={done} />
        </p>
        {settings.preview && <p className={styles.preview}>{form.preview}</p>}
      </div>
    );
  }

  return (
    <form {...props} className={styles.form}>
      <h3>{partners.formTitle}</h3>
      <div className={styles.pair}>
        <Text name="organisation" label={partners.organisation} error={errors.organisation} autoComplete="organization" />
        <Select name="type" label={partners.type} error={errors.type} options={partners.types} pick={form.pick} />
        <Text name="name" label={form.name} error={errors.name} autoComplete="name" />
        <Text name="contact" label={form.contact} error={errors.contact} contact />
      </div>
      <Area name="message" label={partners.message} optional={form.optional} />
      <Send label={partners.submit} state={state} words={form} />
    </form>
  );
}
