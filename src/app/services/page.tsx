import Services from "../../components/Services";
import HowItWorks from "../../components/HowItWorks";

export const metadata = { title: "Services" };

export default function ServicesPage() {
  return (
    <main>
      <Services />
      <HowItWorks />
    </main>
  );
}