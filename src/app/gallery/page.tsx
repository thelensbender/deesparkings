import Gallery from "../../components/Gallery";

export const metadata = { title: "Gallery" };

export default function GalleryPage() {
  return (
    <main>
      <Gallery />
      <p className="bg-white pb-10 text-center text-navy">Sample images</p>
    </main>
  );
}