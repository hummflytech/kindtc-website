"use client";

import { useEffect, useState } from "react";
import { whatsappLink } from "@/lib/site";
import { SocialIcon } from "./social-icon";

/** Floating WhatsApp shortcut. Appears once the visitor scrolls past the hero so it never covers it. */
export function WhatsAppButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 480);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <a
      href={whatsappLink("Hello Kind Trading & Construction, I'd like to ask about…")}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={visible ? 0 : -1}
      aria-hidden={!visible}
      className={`group fixed right-4 bottom-4 z-40 flex items-center gap-2 rounded-full bg-[#25D366] p-3 text-white shadow-lg shadow-black/15 transition-all duration-300 hover:pr-4 sm:right-6 sm:bottom-6 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
      }`}
      aria-label="Chat with us on WhatsApp"
    >
      <SocialIcon name="WhatsApp" className="size-5" />
      <span className="max-w-0 overflow-hidden text-sm font-semibold whitespace-nowrap transition-all duration-300 group-hover:max-w-40">
        Chat on WhatsApp
      </span>
    </a>
  );
}
