/** PDI Pro wordmark: bold white "PDI" as in the reference, with a light "PRO". */
export default function Logo({ className }: { className?: string }) {
  return (
    <span className={`logo ${className ?? ""}`}>
      PDI<span className="logo-pro">PRO</span>
    </span>
  );
}
