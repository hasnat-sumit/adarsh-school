"use client";

import Link from "next/link";
import { useState } from "react";
import { GraduationCap, Menu } from "lucide-react";

import { Button } from "@/components/ui/button";
import { NavigationOverlay } from "@/components/public/navigation-overlay";
import { AdmissionPanel } from "@/components/public/admission-panel";

type ActiveOverlay = "navigation" | "admission" | null;

function MainNavbar() {
  const [activeOverlay, setActiveOverlay] = useState<ActiveOverlay>(null);
  const [isDark, setIsDark] = useState(false);

  function toggleTheme() {
    const nextThemeIsDark = !isDark;
    document.documentElement.classList.toggle("dark", nextThemeIsDark);
    setIsDark(nextThemeIsDark);
  }

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/80">
        <div className="mx-auto grid h-20 w-full max-w-wide grid-cols-[1fr_auto_1fr] items-center px-gutter">
          <Button
            type="button"
            variant="ghost"
            size="icon-lg"
            aria-label="Open navigation menu"
            aria-haspopup="dialog"
            aria-expanded={activeOverlay === "navigation"}
            onClick={() => setActiveOverlay("navigation")}
            className="justify-self-start"
          >
            <Menu aria-hidden="true" />
          </Button>

          <Link
            href="/"
            aria-label="Adarsh School home"
            className="flex items-center gap-2.5 justify-self-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm sm:size-11">
              <GraduationCap aria-hidden="true" className="size-6" />
            </span>
            <span className="flex flex-col items-start leading-tight">
              <span className="font-heading text-base font-semibold tracking-tight text-foreground sm:text-lg">
                Adarsh School
              </span>
              <span className="text-xs text-muted-foreground" lang="bn">
                আদর্শ স্কুল
              </span>
            </span>
          </Link>

          <Button
            type="button"
            size="default"
            aria-haspopup="dialog"
            aria-expanded={activeOverlay === "admission"}
            onClick={() => setActiveOverlay("admission")}
            className="justify-self-end px-3 sm:px-5"
          >
            Admission
          </Button>
        </div>
      </header>

          <NavigationOverlay
        open={activeOverlay === "navigation"}
        onOpenChange={(open) => setActiveOverlay(open ? "navigation" : null)}
        onNavigate={() => setActiveOverlay(null)}
        isDark={isDark}
        onToggleTheme={toggleTheme}
      />
      <AdmissionPanel
        open={activeOverlay === "admission"}
        onOpenChange={(open) => setActiveOverlay(open ? "admission" : null)}
        onNavigate={() => setActiveOverlay(null)}
      />
    </>
  );
}

export { MainNavbar };
