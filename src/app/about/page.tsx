const values = [
  { title: "Careful", text: "We treat your space the way we would treat our own." },
  { title: "Reliable", text: "We agree a time and we keep to it." },
  { title: "Clear", text: "You get your price before any work starts." },
];

export const metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <main className="bg-[#EEF1F8] text-navy">
      <div className="bg-navy px-6 py-20 text-center text-white">
        <h1 className="text-4xl font-extrabold uppercase">About us</h1>
        <p className="mx-auto mt-4 max-w-xl">DeeSparklings is a sample cleaning company, built to show what your website could look like.</p>
      </div>
      <ul className="mx-auto grid max-w-5xl gap-6 px-6 py-16 md:grid-cols-3">
        {values.map((value) => (
          <li key={value.title} className="rounded-2xl border-t-4 border-gold bg-white p-6">
            <h2 className="mb-2 text-xl font-semibold">{value.title}</h2>
            <p>{value.text}</p>
          </li>
        ))}
      </ul>
    </main>
  );
}