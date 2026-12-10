import Link from "next/link";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-brand-black">
      <div aria-hidden="true" className="bg-grid absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]" />
      <div className="relative mx-auto flex min-h-[70svh] max-w-3xl flex-col items-center justify-center px-6 py-24 text-center">
        <p className="text-outline text-[9rem] font-black leading-none tracking-tighter sm:text-[12rem]">404</p>
        <h1 className="mt-6 text-3xl font-bold tracking-tight sm:text-4xl">
          This shipment went <span className="text-brand-green">off course.</span>
        </h1>
        <p className="mt-5 text-brand-white/60">
          The page you&apos;re looking for doesn&apos;t exist or has moved.
        </p>
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/"
            className="rounded-full bg-brand-green px-8 py-4 text-sm font-semibold text-brand-black transition hover:bg-brand-white"
          >
            Back to home
          </Link>
          <Link
            href="/contact"
            className="rounded-full border border-brand-white/25 px-8 py-4 text-sm font-semibold transition hover:border-brand-green hover:text-brand-green"
          >
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
