"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { plans, site, waLink } from "@/lib/content";

type Errors = Partial<Record<"name" | "car" | "date", string>>;

export default function BookingForm() {
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);

  // Pricing cards link here as /contact?plan=Essential: pre-select that plan.
  useEffect(() => {
    const want = new URLSearchParams(window.location.search).get("plan");
    if (!want || !formRef.current) return;
    const radios = formRef.current.querySelectorAll<HTMLInputElement>('input[name="plan"]');
    radios.forEach((r) => {
      if (r.value.startsWith(`${want} `)) r.checked = true;
    });
  }, []);
  const today = new Date().toISOString().slice(0, 10);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get("name") || "").trim();
    const car = String(f.get("car") || "").trim();
    const date = String(f.get("date") || "");
    const area = String(f.get("area") || "");
    const plan = String(f.get("plan") || "");

    const next: Errors = {};
    if (name.length < 2) next.name = "Please enter your name.";
    if (car.length < 2) next.car = "Which car are you taking delivery of?";
    if (!date) next.date = "Pick your delivery date.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const msg = [
      `Hi ${site.name}, I'd like to book a PDI.`,
      `Name: ${name}`,
      `Car: ${car}`,
      `Delivery date: ${date}`,
      `Area: ${area}`,
      `Plan: ${plan}`,
    ].join("\n");
    window.open(waLink(msg), "_blank", "noopener");
    setSent(true);
  }

  return (
    <form className="form" ref={formRef} onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="f-name">Your name</label>
        <input id="f-name" name="name" autoComplete="name" aria-invalid={!!errors.name} aria-describedby="e-name" />
        <p id="e-name" className="field-error">{errors.name}</p>
      </div>
      <div className="field">
        <label htmlFor="f-car">Car model</label>
        <input id="f-car" name="car" placeholder="e.g. Creta SX(O) diesel" aria-invalid={!!errors.car} aria-describedby="e-car" />
        <p id="e-car" className="field-error">{errors.car}</p>
      </div>
      <div className="field-row">
        <div className="field">
          <label htmlFor="f-date">Delivery date</label>
          <input id="f-date" name="date" type="date" min={today} aria-invalid={!!errors.date} aria-describedby="e-date" />
          <p id="e-date" className="field-error">{errors.date}</p>
        </div>
        <div className="field">
          <label htmlFor="f-area">Dealer area</label>
          <select id="f-area" name="area" defaultValue={site.areas[0]}>
            {site.areas.map((a) => (
              <option key={a}>{a}</option>
            ))}
            <option>Other</option>
          </select>
        </div>
      </div>
      <fieldset className="field plan-pick">
        <legend>Plan</legend>
        <div className="plan-pick-row">
          {plans.map((p) => (
            <label key={p.name} className="plan-opt">
              <input type="radio" name="plan" value={`${p.name} (₹${p.price})`} defaultChecked={p.featured} />
              <span>
                {p.name} <b>₹{p.price.toLocaleString("en-IN")}</b>
              </span>
            </label>
          ))}
        </div>
      </fieldset>
      <button type="submit" className="btn btn-white btn-lg btn-block">
        <WaIcon /> Send booking on WhatsApp
      </button>
      <p className="form-note" role="status">
        {sent
          ? "WhatsApp opened with your details. Press send there and we'll confirm your slot."
          : "Opens WhatsApp with your details filled in. Nothing is charged until after the inspection."}
      </p>
    </form>
  );
}

export function WaIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z" />
    </svg>
  );
}
