"use client";

import { FormEvent, useState } from "react";

const field = "mt-1 w-full rounded-lg border border-slate-500 bg-white p-3 font-normal";
const rooms = ["1", "2", "3", "4", "5 or more"];
const inputs = [
  { name: "name", label: "Full name", type: "text" },
  { name: "email", label: "Email", type: "email" },
  { name: "phone", label: "Phone", type: "tel" },
  { name: "address", label: "Address", type: "text" },
  { name: "date", label: "Preferred date", type: "date" },
];
const selects = [
  { name: "service", label: "Type of clean", options: ["Regular home clean", "Deep clean", "Move in or out", "Office cleaning"] },
  { name: "bedrooms", label: "Bedrooms", options: rooms },
  { name: "bathrooms", label: "Bathrooms", options: rooms },
];
const bubbles = [
  { left: "8%", size: 60, delay: "0s" },
  { left: "24%", size: 28, delay: "-3s" },
  { left: "68%", size: 36, delay: "-6s" },
  { left: "85%", size: 70, delay: "-4s" },
];

export default function QuotePage() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    setStatus("sending");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      if (!res.ok) throw new Error("Request failed");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  return (
    <main className="bg-[#EEF1F8] pb-16 text-navy">
      <div className="relative overflow-hidden bg-navy px-6 pt-16 pb-28 text-center text-white">
        {bubbles.map((b) => (
          <span
            key={b.left}
            aria-hidden="true"
            className="bubble pointer-events-none absolute -bottom-20 rounded-full border-2 border-white/50 bg-white/10 opacity-30.bubble { animation: rise 9s linear infinite; }

@keyframes rise {
  to { transform: translateY(-420px); opacity: 0; }
}"
            style={{ left: b.left, width: b.size, height: b.size, animationDelay: b.delay }}
          />
        ))}
        <h1 className="text-4xl font-extrabold uppercase md:text-5xl">Get a quote</h1>
        <p className="mt-3">Tell us about your space. We will send your price after reviewing it.</p>
      </div>

      <form onSubmit={handleSubmit} className="relative mx-4 -mt-16 grid max-w-3xl gap-5 rounded-2xl bg-white p-6 font-semibold shadow-xl sm:grid-cols-2 md:mx-auto">
        {inputs.map((input) => (
          <label key={input.name}>
            <div className="flex gap-1">
              <p>{input.label}</p>
              {input.name !== "date" && <p className="text-red-600">*</p>}
            </div>
            <input name={input.name} type={input.type} required={input.name !== "date"} className={field} />
          </label>
        ))}
        {selects.map((select) => (
          <label key={select.name}>
            {select.label}
            <select name={select.name} className={field}>
              {select.options.map((option) => (
                <option key={option}>{option}</option>
              ))}
            </select>
          </label>
        ))}
        <label className="sm:col-span-2">
          Anything we should know?
          <textarea name="notes" rows={4} className={field} />
        </label>
        <button disabled={status === "sending"} className="rounded bg-gold p-4 font-semibold uppercase sm:col-span-2">
          {status === "sending" ? "Sending..." : "Send request"}
        </button>
        <p aria-live="polite" className="text-center sm:col-span-2">
          {status === "sent" && "Request sent. We will get back to you with a price."}
          {status === "error" && "Your request was not sent. Please try again."}
        </p>
      </form>
    </main>
  );
}