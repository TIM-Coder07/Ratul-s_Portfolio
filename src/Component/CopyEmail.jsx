"use client";
import { useState } from "react";

export default function CopyEmail({ email }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard blocked: the address is still on screen to select by hand.
    }
  };
  return <button type="button" onClick={copy} className="btn ghost" aria-live="polite">{copied ? "Copied" : "Copy email"}</button>;
}