import Link from "next/link";

const columns = [
  {
    title: "Services",
    items: ["Regular clean", "Deep clean", "Move in or out", "Office cleaning"].map((label) => ({ label, href: "/services" })),
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "/about" },
      { label: "Gallery", href: "/gallery" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy policy", href: "/privacy" },
    ],
  },
  {
    title: "Contact",
    items: [
      { label: "(555) 010-0123", href: "tel:+15550100123" },
      { label: "hello@example.com", href: "mailto:hello@example.com" },
      { label: "Sample service area", href: "/contact" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-navy px-6 pt-16 pb-6 text-white">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-serif text-3xl">DeeSparklings</p>
          <p className="mt-2 mb-5">Home and office cleaning, done with care.</p>
          <Link href="/quote" className="inline-block rounded bg-gold px-6 py-3 font-semibold text-navy">
            Get a quote
          </Link>
        </div>
        {columns.map((column) => (
          <div key={column.title}>
            <h2 className="mb-3 font-semibold text-gold">{column.title}</h2>
            <ul className="space-y-2">
              {column.items.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="hover:text-gold">{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-10 border-t border-white/20 pt-5 text-center">© 2026 DeeSparklings (demo site: sample company and reviews)</p>
    </footer>
  );
}