import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen grid place-items-center p-8">
      <div className="max-w-xl text-center">
        <h1 className="text-3xl md:text-4xl font-bold">Case Studies</h1>
        <p className="mt-3 text-slate-600">
          Copywriting + UX writing for local businesses.
        </p>
        <div className="mt-6">
          <Link
            href="/case-studies/harborlight-charters"
            className="inline-block rounded-lg border px-4 py-2 hover:bg-slate-50"
          >
            HarborLight Charters (Destin, FL)
          </Link>
        </div>
      </div>
    </main>
  );
}
