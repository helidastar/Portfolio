import Image from "next/image";

/* The star mark, reused wherever a sparkle is needed. Decorative by default —
   pass a label only when the star carries meaning on its own. */

export default function Star({
  size = 16,
  className = "",
  label,
}: {
  size?: number;
  className?: string;
  label?: string;
}) {
  return (
    <Image
      src="/star.png"
      alt={label ?? ""}
      aria-hidden={label ? undefined : true}
      width={size}
      height={Math.round((size * 342) / 364)}
      className={`inline-block shrink-0 select-none ${className}`}
    />
  );
}
