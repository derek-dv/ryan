export function StatBlock({
  value,
  label,
  light = false,
}: {
  value: string;
  label: string;
  light?: boolean;
}) {
  return (
    <div className={`rounded-[24px] border px-6 py-5 ${light ? "border-white/12 bg-white/5" : "border-[var(--color-line)] bg-white"}`}>
      <p className={`font-serif text-3xl ${light ? "text-white" : "text-[var(--color-navy)]"}`}>
        {value}
      </p>
      <p className={`mt-2 text-sm leading-6 ${light ? "text-white/72" : "text-[var(--color-slate)]"}`}>
        {label}
      </p>
    </div>
  );
}
