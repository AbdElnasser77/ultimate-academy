"use client";

import Link from "next/link";
import { useState } from "react";
import { Fill } from "./Fill";
import styles from "./Form.module.css";
import type { Words } from "./content";
import { Check, Choice, isContact, NewTitle, Select, Send, Text, useForm } from "./form";
import { send } from "./send";
import { settings } from "./settings";
import { useProgram } from "./useProgram";

type Props = { form: Words["form"]; waitlist: Words["waitlist"]; programs: Words["programs"]["items"]; home: { href: string; label: string } };

export function Waitlist({ form, waitlist, programs, home }: Props) {
  const [program, setProgram] = useProgram();
  const [minor, setMinor] = useState("");
  const [done, setDone] = useState<Record<string, string> | null>(null);
  const { errors, state, props } = useForm(
    (values) => ({
      program: !values.program && form.pickError,
      name: !values.name && form.required,
      minor: !values.minor && form.pickError,
      ...(values.minor === "yes" && {
        age: !values.age && form.pickError,
        guardian: !values.guardian && form.required,
      }),
      contact: !isContact(values.contact) && form.contactError,
      ...(values.minor === "yes" && { consent: !values.consent && waitlist.consentError }),
    }),
    async ({ program: id, name, contact, level, minor: under, age = "", guardian = "" }) => {
      await send({ kind: "waitlist", program: id, name, contact, level, minor: under === "yes", age, guardian });
      setDone({ name: guardian || name, contact, program: programs.find((item) => item.id === id)?.name ?? "" });
    },
  );

  if (done) {
    return (
      <div className={styles.done}>
        <NewTitle>{waitlist.done.title}</NewTitle>
        <p>
          <Fill text={waitlist.done.body} values={done} />
        </p>
        <p>{waitlist.note}</p>
        {settings.preview && (
          <figure className={styles.message}>
            <figcaption>{waitlist.done.message}</figcaption>
            <p>
              <Fill text={waitlist.done.confirmation} values={done} />
            </p>
          </figure>
        )}
        {settings.preview && <p className={styles.preview}>{form.preview}</p>}
        <Link href={home.href} className="button outline">
          {home.label}
        </Link>
      </div>
    );
  }

  return (
    <form {...props} className={styles.form}>
      <Choice
        name="program"
        label={waitlist.program}
        error={errors.program}
        options={programs.map((item) => ({ value: item.id, label: item.name, note: item.for }))}
        value={program}
        onChange={setProgram}
      />
      <Text name="name" label={waitlist.name} error={errors.name} autoComplete="name" />
      <Select name="level" label={waitlist.level} optional={form.optional} options={waitlist.levels} pick={form.pick} />
      <Choice
        name="minor"
        label={waitlist.minor}
        error={errors.minor}
        options={[
          { value: "yes", label: waitlist.yes },
          { value: "no", label: waitlist.no },
        ]}
        value={minor}
        onChange={setMinor}
      />
      {minor === "yes" ? (
        <div className={styles.guardian}>
          <Select name="age" label={waitlist.age} error={errors.age} options={waitlist.ages} pick={form.pick} />
          <Text name="guardian" label={waitlist.guardian} error={errors.guardian} />
          <Text name="contact" label={waitlist.guardianContact} error={errors.contact} contact />
          <Check name="consent" label={waitlist.consent} error={errors.consent} />
        </div>
      ) : (
        <Text name="contact" label={form.contact} error={errors.contact} contact />
      )}
      <p>{waitlist.note}</p>
      <Send label={waitlist.submit} state={state} words={form} />
    </form>
  );
}
