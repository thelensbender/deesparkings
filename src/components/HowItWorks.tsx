const steps = [
  {
    title: "Send a request",
    text: "Tell us about your space and when suits you.",
    icon: "M22 2 11 13M22 2l-7 20-4-9-9-4z",
  },
  {
    title: "Get your price",
    text: "We review your request and send a quote.",
    icon: "M20 13l-7 7-10-10V3h7zM7.5 7.5h.01",
  },
  {
    title: "Enjoy the clean",
    text: "Our team arrives and leaves your space sparkling.",
    icon: "M11 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM19 16v5M16.5 18.5h5",
  },
];

export default function HowItWorks() {
  return (
    <section className="bg-[#EEF1F8] px-6 py-20 text-center text-navy">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-10 font-serif text-4xl">How it works</h2>
        <ol className="grid gap-6 md:grid-cols-3">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-2xl bg-white px-6 py-8 transition-transform hover:-translate-y-1">
              <span className="inline-flex h-18 w-18 items-center justify-center rounded-full bg-navy text-gold">
                <svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d={step.icon} />
                </svg>
              </span>
              <h3 className="mt-5 mb-2 text-lg font-semibold">
                {index + 1}. {step.title}
              </h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}