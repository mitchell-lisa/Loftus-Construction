// The three speed lines from the Loftus wordmark, used as a rule.
export default function Speed({ className = "" }: { className?: string }) {
  return (
    <span aria-hidden className={`speed ${className}`}>
      <span /><span /><span />
    </span>
  );
}
