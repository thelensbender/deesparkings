import Hero from "../components/Hero";
import Services from "../components/Services";
import HowItWorks from "../components/HowItWorks";
import Gallery from "../components/Gallery";
import ReviewsFaq from "../components/ReviewsFaq";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <HowItWorks />
      <Gallery />
      <ReviewsFaq />
    </main>
  );
}