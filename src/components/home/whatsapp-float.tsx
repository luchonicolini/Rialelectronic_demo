"use client";

import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { whatsappUrl } from "@/lib/site";

export function WhatsappFloat() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function updateVisibility() {
      const isShortPage =
        document.documentElement.scrollHeight <= window.innerHeight + 160;
      setVisible(isShortPage || window.scrollY > 280);
    }

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  return (
    <aside
      aria-label="Atención por WhatsApp"
      className={`fixed bottom-4 right-4 z-40 flex items-center sm:bottom-6 sm:right-6 transition-all duration-200 motion-reduce:transition-none ${
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-3 pointer-events-none"
      }`}
    >
      <a
        href={whatsappUrl(
          "¡Hola Rial Electrónica! Vengo desde la web y quiero consultar por un producto."
        )}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Consultar por WhatsApp"
        title="Consultar por WhatsApp"
        tabIndex={visible ? 0 : -1}
        className="group relative inline-flex size-12 items-center justify-center rounded-full bg-[var(--success)] text-white shadow-[0_8px_24px_rgba(13,122,83,0.28)] transition-transform duration-200 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--success)]"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-foreground px-3 py-1.5 text-xs font-semibold text-background opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block"
        >
          Consultar por WhatsApp
        </span>
        <MessageCircle className="size-5 shrink-0" aria-hidden="true" />
      </a>
    </aside>
  );
}
