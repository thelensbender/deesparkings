import { createClient } from "@supabase/supabase-js";
import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { isAdmin } from "../lib/auth";
import DeleteButton from "./DeleteButton";

const statuses = ["new", "contacted", "booked"];
const badge: Record<string, string> = {
  new: "bg-gold text-navy",
  contacted: "bg-blue-100 text-blue-900",
  booked: "bg-green-100 text-green-900",
};

async function getSupabase() {
  // Checked here too, because server actions can be called directly.
  if (!isAdmin((await headers()).get("authorization")))
    throw new Error("Not allowed");
  return createClient(
    process.env.SUPABASE_URL!,
    process.env.SUPABASE_SECRET_KEY!,
  );
}

async function updateStatus(formData: FormData) {
  "use server";
  const supabase = await getSupabase();
  const status = String(formData.get("status"));
  if (!statuses.includes(status)) return;

  const { error } = await supabase
    .from("quotes")
    .update({ status })
    .eq("id", Number(formData.get("id")));
  if (error) throw new Error(error.message);
  revalidatePath("/admin");
}

async function deleteQuote(formData: FormData) {
  "use server";
  const supabase = await getSupabase(); // checks the login
  const { error } = await supabase
    .from("quotes")
    .delete()
    .eq("id", Number(formData.get("id")));
  if (error) throw new Error(error.message);
  revalidatePath("/admin");
}

export const metadata = { title: "Admin", robots: { index: false } };

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const supabase = await getSupabase();
  const { q = "" } = await searchParams;
  const { data, error } = await supabase
    .from("quotes")
    .select("*")
    .order("created_at", { ascending: false });
  const all = data ?? [];
  const term = String(q).trim().toLowerCase();
  const quotes = all.filter((quote) =>
    [
      quote.name,
      quote.email,
      quote.phone,
      quote.address,
      quote.service,
      quote.status,
      quote.notes,
    ]
      .join(" ")
      .toLowerCase()
      .includes(term),
  );

  return (
    <main className="min-h-screen bg-[#EEF1F8] px-4 py-10 text-navy">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-6 text-3xl font-extrabold">Quote requests</h1>

        <div className="mb-6 grid grid-cols-3 gap-3">
          {statuses.map((status) => (
            <div key={status} className="rounded-2xl bg-navy p-4 text-white">
              <p className="text-3xl font-extrabold text-gold">
                {all.filter((quote) => quote.status === status).length}
              </p>
              <p className="capitalize">{status}</p>
            </div>
          ))}
        </div>

        <form action="/admin" className="mb-6 flex gap-2">
          <input
            key={q}
            name="q"
            type="search"
            defaultValue={q}
            placeholder="Search name, email, phone, status..."
            aria-label="Search requests"
            className="min-w-0 flex-1 rounded-lg border border-slate-400 bg-white p-3"
          />
          <button className="rounded-lg bg-navy px-5 font-semibold text-white">
            Search
          </button>
        </form>

        {error && <p>Could not load requests.</p>}
        {!error && quotes.length === 0 && (
          <p>{term ? "No matching requests." : "No requests yet."}</p>
        )}

        <ul className="grid gap-4 md:grid-cols-2">
          {quotes.map((quote) => (
            <li
              key={quote.id}
              className="flex flex-col rounded-2xl bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold">{quote.name}</h2>
                  <p className="text-sm text-slate-500">
                    {new Date(quote.created_at).toLocaleDateString("en-US", {
                      dateStyle: "medium",
                    })}
                  </p>
                </div>
                <span
                  className={`rounded-full px-3 py-1 text-sm font-semibold capitalize ${badge[quote.status] ?? ""}`}
                >
                  {quote.status}
                </span>
              </div>

              <div className="mt-3 break-words leading-7">
                <a href={`mailto:${quote.email}`} className="block underline">
                  {quote.email}
                </a>
                <a href={`tel:${quote.phone}`} className="block underline">
                  {quote.phone}
                </a>
                <p>{quote.address}</p>
              </div>

              <p className="mt-3 rounded-lg bg-[#EEF1F8] p-3">
                {quote.service} · {quote.bedrooms} bed · {quote.bathrooms} bath
                · {quote.date || "No date"}
              </p>
              {quote.notes && <p className="mt-3 break-words">{quote.notes}</p>}

              <form action={updateStatus} className="mt-auto flex gap-2 pt-4">
                <input type="hidden" name="id" value={quote.id} />
                <select
                  key={quote.status}
                  name="status"
                  aria-label="Status"
                  defaultValue={quote.status}
                  className="flex-1 rounded-lg border border-slate-400 p-2 capitalize"
                >
                  {statuses.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}
                </select>
                <button className="rounded-lg bg-gold px-5 font-semibold">
                  Save
                </button>
              </form>
              <form action={deleteQuote} className="mt-2 text-right">
                <input type="hidden" name="id" value={quote.id} />
                <DeleteButton />
              </form>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
