"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Mail } from "lucide-react";

/**
 * The email area of the Contact section: a main "send an email" button
 * showing the address, plus a small "Copy" button that gives a clear
 * "Copied" confirmation. Useful for visitors who don't use a desktop
 * email app and just want the address.
 */
export default function EmailActions({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      // Older browsers: fall back to a hidden text box.
      const box = document.createElement("textarea");
      box.value = email;
      box.setAttribute("readonly", "");
      box.style.position = "absolute";
      box.style.left = "-9999px";
      document.body.appendChild(box);
      box.select();
      try {
        document.execCommand("copy");
      } catch {
        return;
      } finally {
        document.body.removeChild(box);
      }
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2200);
  };

  return (
    <div className="flex flex-col sm:flex-row items-center gap-3">
      <a
        href={`mailto:${email}`}
        className="group inline-flex items-center gap-3 rounded-full bg-foreground text-background pl-2 pr-7 py-2 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_40px_-10px_var(--accent)]"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-background text-accent transition-transform duration-300 group-hover:rotate-[-8deg] group-hover:scale-105">
          <Mail size={16} />
        </span>
        {email}
      </a>

      <button
        type="button"
        onClick={copy}
        aria-label={copied ? "Email address copied" : "Copy email address"}
        className="inline-flex h-[52px] min-w-[132px] items-center justify-center gap-2 rounded-full border border-border px-6 text-sm font-medium transition-colors hover:border-foreground"
      >
        <AnimatePresence mode="wait" initial={false}>
          {copied ? (
            <motion.span
              key="copied"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="inline-flex items-center gap-2 text-accent"
            >
              <Check size={15} />
              Copied
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="inline-flex items-center gap-2"
            >
              <Copy size={15} />
              Copy email
            </motion.span>
          )}
        </AnimatePresence>
      </button>

      <span className="sr-only" role="status" aria-live="polite">
        {copied ? "Email address copied to clipboard" : ""}
      </span>
    </div>
  );
}
