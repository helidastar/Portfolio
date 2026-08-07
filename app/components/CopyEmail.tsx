"use client";

import { useEffect, useState } from "react";

/* Copies the address and says so. Falls back to opening a mail client when the
   clipboard is unavailable, so the button always does something useful. */

const EMAIL = "chrdy.4u@gmail.com";

export default function CopyEmail({
  className = "",
  children,
}: {
  className?: string;
  children?: React.ReactNode;
}) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(t);
  }, [copied]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <button type="button" onClick={copy} className={className}>
      <span aria-hidden="true">
        {copied ? "Email copied" : (children ?? EMAIL)}
      </span>
      <span className="sr-only">
        {copied ? `${EMAIL} copied to clipboard` : `Copy ${EMAIL} to clipboard`}
      </span>
    </button>
  );
}
