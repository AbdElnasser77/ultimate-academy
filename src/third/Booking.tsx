"use client";

import { useRef, useState } from "react";
import { Fill } from "./Fill";
import styles from "./Form.module.css";
import type { Words } from "./content";
import { Check, Choice, NewTitle, useForm } from "./form";
import { settings } from "./settings";
import { useProgram } from "./useProgram";

/** An example. A real one is made once, when the review opens, so trying to pay again never makes a second booking. */
const number = "M7-1001";

/** Phase two, to click through: nothing is booked and there is no payment in it. */
export function Booking({ booking, form, programs }: { booking: Words["booking"]; form: Words["form"]; programs: Words["programs"] }) {
  const [step, setStep] = useState(0);
  const [program, setProgram] = useProgram();
  const [slot, setSlot] = useState("");
  const [payment, setPayment] = useState<"" | "failed" | "done">("");
  const [touched, setTouched] = useState(false);
  /** Which of the two payment buttons was pressed. */
  const outcome = useRef<"failed" | "done">("done");
  const chosen = programs.items.find((item) => item.id === program);

  const go = (to: number) => {
    setTouched(true);
    setStep(to);
  };

  const { errors, props } = useForm(
    (values) =>
      step === 0
        ? { program: !values.program && form.pickError }
        : step === 1
          ? { slot: !values.slot && form.pickError }
          : { agree: !values.agree && booking.agreeError },
    async () => {
      if (step < 2) go(step + 1);
      else setPayment(outcome.current);
    },
  );

  const terms = chosen && booking.terms[chosen.id];
  const pack = chosen && settings.packages[chosen.id];
  const title = step === 2 ? booking.review : step === 1 && chosen ? booking.slot[chosen.id] : booking.program;

  if (payment === "done") {
    return (
      <div key="done" className={styles.done}>
        <NewTitle>{booking.done.title}</NewTitle>
        <dl className={styles.rows}>
          <Row name={booking.done.number} value={number} />
          <Row name={booking.steps[0]} value={chosen?.name} />
          <Row name={booking.slotRow} value={slot} />
          <Row name={booking.done.attend} value={booking.done.attendBody} />
        </dl>
        <button
          type="button"
          className="button outline"
          onClick={() => {
            setPayment("");
            setSlot("");
            go(0);
          }}
        >
          {booking.done.again}
        </button>
      </div>
    );
  }

  if (payment === "failed") {
    return (
      <div key="failed" className={styles.done}>
        <NewTitle>{booking.failed.title}</NewTitle>
        <p>
          <Fill text={booking.failed.body} values={{ id: number }} />
        </p>
        <button type="button" className="button" onClick={() => setPayment("done")}>
          {booking.failed.retry}
        </button>
      </div>
    );
  }

  return (
    <form {...props} className={styles.form}>
      <ol className={styles.steps}>
        {booking.steps.map((name, index) => (
          <li key={name} aria-current={index === step ? "step" : undefined} data-done={index < step}>
            {name}
          </li>
        ))}
      </ol>

      <NewTitle key={step} quiet={!touched}>
        {title}
      </NewTitle>

      {step === 0 && (
        <Choice
          key="program"
          name="program"
          label={booking.program}
          hideLabel
          error={errors.program}
          options={programs.items.map((item) => ({ value: item.id, label: item.name, note: item.for }))}
          value={program}
          onChange={setProgram}
        />
      )}

      {step === 1 && chosen && (
        <Choice
          key="slot"
          name="slot"
          label={booking.slot[chosen.id]}
          hideLabel
          error={errors.slot}
          options={booking.slots.map((name) => ({ value: name, label: name }))}
          value={slot}
          onChange={setSlot}
        />
      )}

      {step === 2 && chosen && pack && terms && (
        <>
          <dl className={styles.rows}>
            <Row name={booking.steps[0]} value={chosen.name} />
            <Row name={booking.slotRow} value={slot} />
            <Row name={programs.sessions} value={pack.sessions || booking.later} />
            <Row name={programs.minutes} value={pack.minutes ? programs.minutesUnit.replace("{n}", pack.minutes) : booking.later} />
            <Row name={booking.total} value={pack.price ? programs.currency.replace("{n}", pack.price) : booking.noPrice} strong />
          </dl>
          <div>
            <h3>{terms}</h3>
            <p>{booking.termsBody}</p>
          </div>
          <Check name="agree" label={booking.agree} error={errors.agree} />
        </>
      )}

      <div className={styles.actions}>
        <button type="submit" className="button" onClick={() => (outcome.current = "done")}>
          {step < 2 ? booking.next : booking.pay}
        </button>
        {step === 2 && (
          <button type="submit" className="button outline" onClick={() => (outcome.current = "failed")}>
            {booking.payFail}
          </button>
        )}
        {step > 0 && (
          <button type="button" className={styles.previous} onClick={() => go(step - 1)}>
            {booking.previous}
          </button>
        )}
      </div>
    </form>
  );
}

function Row({ name, value, strong }: { name: string; value?: string; strong?: boolean }) {
  return (
    <div data-strong={strong}>
      <dt>{name}</dt>
      <dd>
        <bdi>{value}</bdi>
      </dd>
    </div>
  );
}
