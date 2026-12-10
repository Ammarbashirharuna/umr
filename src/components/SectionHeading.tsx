export default function SectionHeading({
  eyebrow,
  title,
  muted,
  text,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  muted?: string;
  text?: string;
  align?: "left" | "center";
}) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <p
        className={`inline-flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.25em] text-brand-green ${
          center ? "justify-center" : ""
        }`}
      >
        <span className="h-px w-8 bg-brand-green" aria-hidden="true" />
        {eyebrow}
      </p>
      <h2 className="mt-5 text-3xl font-bold leading-[1.1] tracking-tight sm:text-4xl lg:text-5xl">
        {title}
        {muted && (
          <>
            {" "}
            <span className="text-brand-white/45">{muted}</span>
          </>
        )}
      </h2>
      {text && (
        <p className="mt-6 text-base leading-relaxed text-brand-white/65 sm:text-lg">{text}</p>
      )}
    </div>
  );
}
