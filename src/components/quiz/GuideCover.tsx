/** Rising sun shared by the results page, the checkout and the PDF guide. */
export function Sunrise({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 400" className={className} aria-hidden="true" fill="none">
      {[78, 106, 134, 162, 190].map((r, i) => (
        <circle key={r} cx="200" cy="200" r={r} className="stroke-accent" strokeWidth="1.2" opacity={0.6 - i * 0.11} />
      ))}
      <circle cx="200" cy="200" r="50" className="fill-accent" />
    </svg>
  );
}

export function GuideCover({ name }: { name: string }) {
  return (
    <div
      className="relative mx-auto aspect-[8.5/11] w-56 overflow-hidden rounded-md bg-[#092a54] text-center text-white shadow-2xl ring-1 ring-white/15 sm:w-64"
      aria-hidden="true"
    >
      <p className="pt-7 text-[9px] font-semibold uppercase tracking-[0.25em] text-accent">Protestant Guide</p>
      <p className="mt-3 font-display text-4xl font-semibold">Beloved</p>
      <Sunrise className="absolute left-1/2 top-[34%] w-52 -translate-x-1/2" />
      <div className="absolute -bottom-10 -left-16 h-36 w-72 rounded-[50%] bg-[#0d4d92]" />
      <div className="absolute -bottom-14 -right-20 h-36 w-72 rounded-[50%] bg-[#0a3a70]" />
      <div className="absolute inset-x-4 bottom-5">
        <p className="text-[10px] text-white/80">Written for</p>
        <p className="truncate font-display text-lg font-semibold">{name}</p>
      </div>
    </div>
  );
}
