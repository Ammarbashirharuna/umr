export default function SectionHeading({
  eyebrow,
  title,
  muted,
  text,
  align = "start",
  as: Tag = "h2",
}: {
  eyebrow: string;
  title: string;
  muted?: string;
  text?: string;
  align?: "start" | "center";
  as?: "h1" | "h2";
}) {
  const center = align === "center";
  return (
    <div className={center ? "mx-auto max-w-3xl text-center" : "max-w-2xl"}>
      <p
        className={`flex items-center gap-3 text-xs font-semibold uppercase tracking-[0.22em] text-brand-green ${
          center ? "justify-center" : ""
        }`}
      >
        <span className="h-px w-8 shrink-0 bg-brand-green" aria-hidden="true" />
        {eyebrow}
      </p>
      <Tag className="mt-5 text-[clamp(1.75rem,1.1rem+2.6vw,3rem)] font-bold leading-[1.12] tracking-tight">
        {title}
        {muted && (
          <>
            {" "}
            <span className="text-brand-white/50">{muted}</span>
          </>
        )}
      </Tag>
      {text && (
        <p className="mt-5 text-base leading-relaxed text-brand-white/70 sm:mt-6 sm:text-lg">{text}</p>
      )}
    </div>
  );
}
