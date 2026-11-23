"use client";

import { useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { site } from "@/data/site";

interface SupportPanelProps {
  address: string;
  network: string;
  note: string;
}

/**
 * The support panel shows the owner's own wallet address, a button that copies
 * it, and a short plain note. That is all it does. It does not connect to a
 * wallet, hold anything, take a payment, mint anything or load any script from
 * elsewhere. Someone who wants to send something does it from their own wallet.
 */
export default function SupportPanel({ address, network, note }: SupportPanelProps) {
  const [copied, setCopied] = useState(false);
  const addressRef = useRef<HTMLElement>(null);
  const timer = useRef<number | undefined>(undefined);

  if (address === "") return null;

  const selectAddress = () => {
    const node = addressRef.current;
    if (!node) return;
    const range = document.createRange();
    range.selectNodeContents(node);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 2400);
    } catch {
      /* Copying was not allowed: mark the address so it can be copied by hand. */
      selectAddress();
    }
  };

  return (
    <div className="max-w-[40rem]">
      {note ? <p className="font-display text-xl leading-relaxed">{note}</p> : null}

      <div className={`rounded-md border border-rule bg-surface p-4 sm:p-5 ${note ? "mt-5" : ""}`}>
        <p className="text-sm text-ink-soft">{site.ui.ownAddress}</p>
        <code ref={addressRef} className="mt-2 block font-mono text-[0.9375rem] leading-relaxed break-all">
          {address}
        </code>
        {network ? (
          <p className="mt-2 text-sm text-ink-soft">
            {site.ui.network}: <span className="text-ink">{network}</span>
          </p>
        ) : null}
        <button
          type="button"
          onClick={copy}
          className="mt-4 inline-flex min-h-11 cursor-pointer items-center gap-2 rounded-md border border-accent-ink px-4 text-[0.9375rem] font-medium text-accent-ink hover:bg-ground"
        >
          {copied ? <Check aria-hidden="true" className="h-4 w-4" /> : <Copy aria-hidden="true" className="h-4 w-4" />}
          <span aria-live="polite">{copied ? site.ui.addressCopied : site.ui.copyAddress}</span>
        </button>
      </div>

      <p className="mt-4 text-sm leading-relaxed text-ink-soft">{site.ui.supportHow}</p>
    </div>
  );
}
