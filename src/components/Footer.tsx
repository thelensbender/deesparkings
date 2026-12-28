import Link from "next/link";

const columns = [
  { title: "Services", items: ["Regular clean", "Deep clean", "Move in or out", "Office cleaning"] },
  { title: "Company", items: ["About", "Gallery", "Contact", "Privacy policy"] },
  { title: "Contact", items: ["[PHONE]", "[EMAIL]", "[SERVICE AREA]"] },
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
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-10 border-t border-white/20 pt-5 text-center">© 2026 DeeSparklings (demo site)</p>
    </footer>
  );
}