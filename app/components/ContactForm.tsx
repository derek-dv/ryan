export function ContactForm() {
  return (
    <form className="rounded-[32px] border border-[var(--color-line)] bg-white p-8 shadow-[var(--shadow-card)]">
      <div className="grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-slate)]">
            First name
          </span>
          <input
            className="mt-2 w-full rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] px-4 py-3 outline-none transition focus:border-[var(--color-gold)]"
            placeholder="First name"
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-slate)]">
            Last name
          </span>
          <input
            className="mt-2 w-full rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] px-4 py-3 outline-none transition focus:border-[var(--color-gold)]"
            placeholder="Last name"
          />
        </label>
      </div>
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <label className="block">
          <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-slate)]">
            Phone
          </span>
          <input
            className="mt-2 w-full rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] px-4 py-3 outline-none transition focus:border-[var(--color-gold)]"
            placeholder="(307) 555-0123"
          />
        </label>
        <label className="block">
          <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-slate)]">
            Email
          </span>
          <input
            className="mt-2 w-full rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] px-4 py-3 outline-none transition focus:border-[var(--color-gold)]"
            placeholder="you@example.com"
            type="email"
          />
        </label>
      </div>
      <label className="mt-5 block">
        <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-slate)]">
          Practice area
        </span>
        <select className="mt-2 w-full rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] px-4 py-3 outline-none transition focus:border-[var(--color-gold)]">
          <option>Choose a practice area</option>
          <option>Civil Litigation</option>
          <option>Business Counsel</option>
          <option>Employment Law</option>
          <option>Estate Planning</option>
          <option>Real Estate Matters</option>
          <option>Appeals & Complex Motions</option>
        </select>
      </label>
      <label className="mt-5 block">
        <span className="text-sm font-semibold uppercase tracking-[0.12em] text-[var(--color-slate)]">
          Tell us about your matter
        </span>
        <textarea
          className="mt-2 min-h-40 w-full rounded-2xl border border-[var(--color-line)] bg-[var(--color-paper)] px-4 py-3 outline-none transition focus:border-[var(--color-gold)]"
          placeholder="Share the basics of your matter, timeline, and any immediate concerns."
        />
      </label>
      <button
        type="submit"
        className="mt-6 inline-flex rounded-full bg-[var(--color-navy)] px-6 py-3 text-sm font-semibold uppercase tracking-[0.12em] text-white transition hover:bg-[var(--color-navy-soft)]"
      >
        Request Consultation
      </button>
    </form>
  );
}
