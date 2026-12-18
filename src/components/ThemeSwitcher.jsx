"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Palette } from "lucide-react";
import { STORAGE_KEY, themes } from "@/lib/themes";

// The starting theme is set by the script in app/layout.jsx.
const ThemeSwitcher = () => {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(null);
  const wrapper = useRef(null);
  const trigger = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e) => {
      if (!wrapper.current?.contains(e.target)) setOpen(false);
    };
    const onKeyDown = (e) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      trigger.current?.focus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const toggle = () => {
    setActive(document.documentElement.getAttribute("data-theme"));
    setOpen((o) => !o);
  };

  const choose = (id) => {
    document.documentElement.setAttribute("data-theme", id);
    setActive(id);
    try {
      localStorage.setItem(STORAGE_KEY, id);
    } catch {
      // Storage is blocked: the theme still applies until the page reloads.
    }
  };

  return (
    <div ref={wrapper} className="relative shrink-0">
      <button
        ref={trigger}
        type="button"
        className="btn btn-outline btn-sm"
        aria-label="Switch UI"
        aria-expanded={open}
        aria-controls="theme-panel"
        onClick={toggle}
      >
        <Palette size={17} strokeWidth={1.7} />
        <span className="hidden sm:inline">Switch UI</span>
      </button>

      {open && (
        <div
          id="theme-panel"
          role="group"
          aria-label="Choose a UI"
          className="theme-panel absolute right-0 top-full mt-2 w-64 rounded-box border border-base-300 bg-base-100 p-2 shadow-xl"
        >
          {themes.map((t) => (
            <button
              key={t.id}
              type="button"
              aria-pressed={active === t.id}
              onClick={() => choose(t.id)}
              className="flex w-full cursor-pointer items-center gap-3 rounded-field px-2 py-2 text-left text-sm hover:bg-base-content/10"
            >
              {/* data-theme here makes the swatch use that theme's own colours */}
              <span
                data-theme={t.id}
                aria-hidden="true"
                className="flex h-7 w-10 shrink-0 items-center justify-center gap-1 rounded-sm border border-base-content/30 bg-base-300"
              >
                <span className="h-3 w-3 rounded-full bg-primary" />
                <span className="h-3 w-3 rounded-full bg-base-content" />
              </span>
              <span className="flex-1">
                <span className="block font-semibold">{t.label}</span>
                <span className="block text-xs text-base-content/60">{t.hint}</span>
              </span>
              {active === t.id && <Check size={16} aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ThemeSwitcher;
