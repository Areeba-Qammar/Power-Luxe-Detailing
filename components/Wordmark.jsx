export default function Wordmark({ className = "" }) {
  return (
    <span className={`font-display font-extrabold tracking-tight ${className}`}>
      <span className="text-cream">POWER</span>
      <span className="text-accent">LUXE</span>
    </span>
  );
}
