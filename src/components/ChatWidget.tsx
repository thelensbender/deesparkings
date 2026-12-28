"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import Image from "next/image";

type Message = { role: "user" | "model"; text: string };

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  async function send(e: FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text || loading) return;

    const next: Message[] = [...messages, { role: "user", text }];
    setMessages(next);
    setInput("");
    setLoading(true);
    setFailed(false);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      if (!res.ok) throw new Error("Request failed");
      const data = await res.json();
      setMessages([...next, { role: "model", text: data.reply }]);
    } catch {
      setMessages(messages);
      setInput(text);
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed right-4 bottom-4 z-50 text-navy">
      {open && (
        <div className="mb-3 flex h-[26rem] max-h-[70vh] w-[calc(100vw-2rem)] max-w-sm flex-col rounded-2xl bg-white shadow-2xl">
          <p className="rounded-t-2xl bg-navy p-4 font-semibold text-white">Ask DeeSparklings</p>
          <div aria-live="polite" className="flex-1 space-y-3 overflow-y-auto p-4">
            <p className="rounded-lg bg-[#EEF1F8] p-3">Hi! I am an AI assistant. Ask me about our cleaning services.</p>
            {messages.map((m, i) => (
              <p key={i} className={`whitespace-pre-wrap break-words rounded-lg p-3 ${m.role === "user" ? "ml-8 bg-gold" : "mr-8 bg-[#EEF1F8]"}`}>
                {m.text}
              </p>
            ))}
            {loading && <p>Typing...</p>}
            {failed && <p>That did not send. Please try again.</p>}
          </div>
          <Link href="/quote" onClick={() => setOpen(false)} className="px-4 pb-2 font-semibold underline">
            Get a quote
          </Link>
          <form onSubmit={send} className="flex gap-2 p-3">
            <input value={input} onChange={(e) => setInput(e.target.value)} maxLength={500} placeholder="Type a question" aria-label="Your question" className="min-w-0 flex-1 rounded-lg border border-slate-400 p-2" />
            <button disabled={loading} className="rounded-lg bg-navy px-4 font-semibold text-white">Send</button>
          </form>
        </div>
      )}
      <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? "Close assistant" : "Chat with our assistant"} className="ml-auto flex items-center gap-2">
        {!open && <span className="rounded-full bg-navy px-4 py-2 text-sm font-semibold text-white shadow-lg">Chat with our assistant</span>}
        <Image src="/bot.png" alt="" width={80} height={80} className="rounded-full border-4 border-gold bg-white object-cover shadow-lg" />
      </button>
    </div>
  );
}