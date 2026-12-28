const reviews = [
  "The kitchen has not looked this good since we moved in.",
  "Easy to book, and the team was on time.",
];

const faqs = [
  { q: "Do I need to be at home?", a: "No, as long as we can get in. Tell us how when you book." },
  { q: "Do you bring supplies?", a: "Yes. Let us know if you prefer your own products." },
  { q: "When do I get the price?", a: "After we review your request." },
];

export default function ReviewsFaq() {
  return (
    <section className="bg-[#EEF1F8] px-6 py-20 text-navy">
      <div className="mx-auto max-w-4xl">
        <h2 className="mb-8 font-serif text-4xl">What clients say</h2>
        <div className="grid gap-6 md:grid-cols-2">
          {reviews.map((review) => (
            <figure key={review} className="rounded-2xl bg-white p-6">
              <blockquote>“{review}”</blockquote>
              <figcaption className="mt-3 font-semibold">Sample review</figcaption>
            </figure>
          ))}
        </div>

        <h2 className="mt-16 mb-4 font-serif text-4xl">Questions</h2>
        {faqs.map((faq) => (
          <details key={faq.q} className="border-b border-navy/20 py-4">
            <summary className="cursor-pointer font-semibold">{faq.q}</summary>
            <p className="mt-2">{faq.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}