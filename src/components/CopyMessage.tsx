"use client";

import { useState } from "react";
import Icon from "./Icon";

/** A ready-made message with a copy button (for forwarding to the dealer). */
export default function CopyMessage({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="copy-msg">
      <p className="copy-msg-text">{text}</p>
      <button type="button" className="btn btn-outline btn-sm" onClick={copy}>
        <Icon name={copied ? "check" : "copy"} size={15} /> {copied ? "Copied" : "Copy message"}
      </button>
      <span className="sr-only" role="status">
        {copied ? "Message copied" : ""}
      </span>
    </div>
  );
}
