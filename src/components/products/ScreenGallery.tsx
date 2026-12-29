"use client";

import Image from "next/image";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import type { ProductScreen } from "@/content/products";
import { cn } from "@/lib/utils";

/** Real product screens in a browser frame, switched with accessible tabs. */
export function ScreenGallery({ screens, label }: { screens: ProductScreen[]; label: string }) {
  const [active, setActive] = useState(0);
  const uid = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const screen = screens[active];

  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = screens.length - 1;
    const next = e.key === "ArrowRight" ? (active === last ? 0 : active + 1) : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label={label} className="[scrollbar-width:none] [&::-webkit-scrollbar]:hidden -mx-5 flex gap-2 overflow-x-auto px-5 pb-1 sm:mx-0 sm:flex-wrap sm:px-0">
        {screens.map((s, n) => (
          <button
            key={s.src}
            ref={(el) => {
              tabs.current[n] = el;
            }}
            id={`${uid}-tab-${n}`}
            role="tab"
            type="button"
            aria-selected={n === active}
            aria-controls={`${uid}-panel`}
            tabIndex={n === active ? 0 : -1}
            onClick={() => setActive(n)}
            onKeyDown={onKey}
            className={cn(
              "shrink-0 rounded-full border px-4 py-2 text-[0.9rem] transition-colors focus-visible:ring-4 focus-visible:ring-accent/25 focus-visible:outline-none",
              n === active ? "border-navy bg-navy text-white" : "border-line bg-white text-navy hover:border-action/50",
            )}
          >
            {s.title}
          </button>
        ))}
      </div>

      <div id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${active}`} className="mt-6">
        <figure>
          <div className="overflow-hidden rounded-[1.25rem] border border-line bg-white shadow-[0_40px_80px_-50px_rgb(16_43_70/0.55)] sm:rounded-[1.5rem]">
            <div className="flex items-center gap-2 border-b border-line bg-mist px-4 py-3" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-line" />
              <span className="h-2.5 w-2.5 rounded-full bg-line" />
              <span className="h-2.5 w-2.5 rounded-full bg-line" />
              <span className="ml-3 truncate rounded-full bg-white px-3 py-1 font-mono text-[0.7rem] text-muted">EstateAI · {screen.title}</span>
            </div>
            <div className="relative aspect-[16/10] bg-white">
              {screens.map((s, n) => (
                <Image
                  key={s.src}
                  src={s.src}
                  alt={n === active ? s.alt : ""}
                  aria-hidden={n === active ? undefined : true}
                  fill
                  sizes="(min-width: 1280px) 1180px, 100vw"
                  priority={n === 0}
                  className={cn("object-cover object-top transition-opacity duration-500", n === active ? "opacity-100" : "opacity-0")}
                />
              ))}
            </div>
          </div>
          <figcaption className="mt-4 max-w-3xl text-[0.98rem] leading-relaxed text-muted" aria-live="polite">
            <span className="font-medium text-navy">{screen.title}.</span> {screen.caption}
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
