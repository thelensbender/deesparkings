import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-[60vh] flex-col items-center justify-center gap-5 bg-[#EEF1F8] px-6 text-center text-navy">
      <p className="text-7xl font-extrabold text-gold">404</p>
      <h1 className="text-3xl font-extrabold">We swept everywhere</h1>
      <p>This page is not here.</p>
      <Link href="/" className="rounded bg-navy px-8 py-4 font-semibold text-white">Back to home</Link>
    </main>
  );
}