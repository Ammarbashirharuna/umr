/** "→" that points the right way in Arabic (RTL) and nudges forward on hover of a `group`. */
export default function Arrow({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block transition-transform duration-300 rtl:-scale-x-100 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 ${className}`}
    >
      →
    </span>
  );
}
