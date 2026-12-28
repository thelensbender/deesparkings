export const metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-2xl px-6 py-16 leading-relaxed">
      <h1 className="mb-6 text-3xl font-extrabold">Privacy policy</h1>
      <p className="mb-4">This is a demo website. Please do not enter real personal details.</p>
      <p className="mb-4">The quote form collects your name, email, phone, address, cleaning details and notes. We use them only to reply to your request.</p>
      <p>They are stored with Supabase and sent to us by Gmail. To have your details deleted, contact us at [EMAIL].</p>
      <p className="mt-4">Chat messages are sent to Google’s Gemini to generate replies. Please do not include personal details.</p>
    </main>
  );
}