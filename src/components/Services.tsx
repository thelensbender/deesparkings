const services = [
  { title: "Regular home clean", text: "Weekly or fortnightly upkeep of kitchens, bathrooms and floors." },
  { title: "Deep clean", text: "The corners, appliances and build-up that routine cleaning misses." },
  { title: "Move in or out", text: "An empty home cleaned before you unpack or hand back the keys." },
  { title: "Office cleaning", text: "Desks, floors and shared spaces kept fresh for your team." },
];

export default function Services() {
  return (
    <section id="services" className="bg-white px-6 py-20 text-navy">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-8 font-serif text-4xl">What we clean</h2>
        <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <li key={service.title} className="border-t-4 border-gold pt-4">
              <h3 className="mb-2 text-lg font-semibold">{service.title}</h3>
              <p className="leading-relaxed">{service.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}