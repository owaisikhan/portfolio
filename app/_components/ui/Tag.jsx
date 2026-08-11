/** Small pill used for tech-stack chips. */
export default function Tag({ children, className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border border-ink-line bg-ink-raised px-3 py-1 text-xs font-medium text-mute ${className}`}
    >
      {children}
    </span>
  );
}
