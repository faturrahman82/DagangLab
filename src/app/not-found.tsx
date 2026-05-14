import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-background p-6">
      <section className="max-w-xl rounded-[2rem] border border-border bg-white p-10 text-center shadow-sm">
        <p className="text-sm font-extrabold text-primary">404</p>
        <h1 className="mt-3 text-4xl font-extrabold tracking-tight">
          Halaman tidak ditemukan.
        </h1>
        <p className="mt-4 text-sm leading-6 text-muted">
          Route asal memang boleh masuk ke halaman ini. Semua route utama aplikasi tetap
          tersedia dari dashboard.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link className="rounded-full bg-primary px-5 py-3 text-sm font-extrabold text-white" href="/dashboard">
            Ke Dashboard
          </Link>
          <Link className="rounded-full border border-border bg-white px-5 py-3 text-sm font-extrabold" href="/">
            Ke Beranda
          </Link>
        </div>
      </section>
    </main>
  );
}
