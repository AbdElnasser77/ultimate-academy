"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { Content } from "@/content/types";
import { whatsappUrl } from "@/lib/whatsapp";
import styles from "./Landing.module.css";

export function ContactForm({ content }: { content: Content["contact"] }) {
  const [sentTo, setSentTo] = useState("");
  const { whatsapp } = content;

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const [name, age, message] = ["name", "age", "message"].map((key) => String(data.get(key) ?? "").trim());
    const lines = [
      whatsapp.greeting,
      "",
      `${whatsapp.name}: ${name}`,
      ...(age ? [`${whatsapp.age}: ${age}`] : []),
      ...(message ? ["", message] : []),
    ];
    const url = whatsappUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener");
    setSentTo(url);
  };

  // method="dialog" makes the browser's own submit do nothing. If someone presses the button
  // before the script has loaded, names and ages never end up in the address bar.
  return (
    <form method="dialog" className={styles.form} onSubmit={send}>
      <label>
        {content.name}
        <input
          name="name"
          autoComplete="name"
          required
          pattern=".*\S.*"
          onInvalid={(event) => event.currentTarget.setCustomValidity(content.nameError)}
          onInput={(event) => event.currentTarget.setCustomValidity("")}
        />
      </label>
      <label>
        <span>
          {content.age} <small>({content.optional})</small>
        </span>
        <select name="age" defaultValue="">
          <option value="">{content.agePick}</option>
          {content.ages.map((age) => (
            <option key={age}>{age}</option>
          ))}
        </select>
      </label>
      <label>
        <span>
          {content.message} <small>({content.optional})</small>
        </span>
        <textarea name="message" rows={3} placeholder={content.messagePlaceholder} />
      </label>
      <button type="submit" className="button">
        {content.submit}
      </button>
      <p className={styles.note} role="status">
        {sentTo && (
          <>
            {content.opened}{" "}
            <a href={sentTo} target="_blank" rel="noopener">
              {content.openAgain}
            </a>
            .
          </>
        )}
      </p>
      <p className={styles.note}>{content.privacy}</p>
    </form>
  );
}
