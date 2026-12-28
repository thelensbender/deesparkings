import Link from "next/link";

const details = [
  { label: "Phone", value: "(555) 010-0123" },
  { label: "Email", value: "hello@example.com" },
  { label: "Service area", value: "Tulsa, Oklahoma, USA" },
];

export const metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <main className="bg-[#EEF1F8] px-6 py-20 text-center text-navy">
      <h1 className="text-4xl font-extrabold uppercase">Contact us</h1>
      <ul className="mx-auto my-10 grid max-w-4xl gap-4 md:grid-cols-3">
        {details.map((d) => (
          <li key={d.label} className="rounded-2xl bg-white p-6">
            <h2 className="font-semibold">{d.label}</h2>
            <p>{d.value}</p>
          </li>
        ))}
      </ul>
      <Link href="/quote" className="inline-block rounded bg-gold px-8 py-4 font-semibold uppercase">Get a quote</Link>
    </main>
  );
}