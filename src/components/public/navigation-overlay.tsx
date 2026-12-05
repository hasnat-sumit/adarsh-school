"use client";

import Link from "next/link";
import {
  ArrowRight,
  Moon,
  Sun,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Container } from "@/components/shared/container";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

type NavigationItem = {
  label: string;
  href: string;
};

type NavigationCategory = {
  title: string;
  items: NavigationItem[];
};

const navigationCategories: NavigationCategory[] = [
  {
    title: "About Us",
    items: [
      { label: "School Overview", href: "/about" },
      { label: "Mission & Vision", href: "/about/mission-vision" },
      { label: "Board of Governance", href: "/about/board-of-governance" },
      { label: "Our Facilities", href: "/about/facilities" },
      { label: "Teachers & Faculty", href: "/about/teachers-faculty" },
    ],
  },
  {
    title: "Academics",
    items: [
      { label: "Primary Section", href: "/academics/primary" },
      { label: "Secondary Section", href: "/academics/secondary" },
      { label: "Curriculum", href: "/academics/curriculum" },
      { label: "Academic Calendar", href: "/academics/calendar" },
      { label: "Daily Schedule", href: "/academics/daily-schedule" },
    ],
  },
  {
    title: "Student Life",
    items: [
      {
        label: "Extracurricular Activities",
        href: "/student-life/activities",
      },
      { label: "Hifz-ul-Quran Programme", href: "/student-life/hifz" },
      { label: "School Events", href: "/student-life/events" },
      { label: "Photo Gallery", href: "/gallery" },
    ],
  },
  {
    title: "News & Events",
    items: [
      { label: "Latest News", href: "/news" },
      { label: "Announcements", href: "/announcements" },
      { label: "Achievements", href: "/achievements" },
    ],
  },
  {
    title: "Results",
    items: [
      { label: "Student Result Search", href: "/results/search" },
      { label: "Result Verification", href: "/results/verification" },
    ],
  },
];

type NavigationOverlayProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
};

function NavigationOverlay({
  open,
  onOpenChange,
  onNavigate,
  isDark,
  onToggleTheme,
}: NavigationOverlayProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        showCloseButton={false}
        className="top-0 left-0 z-50 flex h-dvh max-h-dvh w-screen max-w-none translate-x-0 translate-y-0 flex-col gap-0 overflow-y-auto rounded-none border-0 bg-background p-0 text-foreground shadow-none ring-0 duration-200 sm:max-w-none"
      >
        <DialogTitle className="sr-only">School navigation</DialogTitle>
        <div className="flex min-h-full flex-col">
          <header className="border-b border-border bg-background">
            <Container
              width="wide"
              className="flex min-h-20 items-center justify-between gap-4 py-3"
            >
              <div>
                <p className="font-heading text-base font-semibold text-foreground">
                  Adarsh School
                </p>
                <p className="text-sm text-muted-foreground">Explore</p>
              </div>
              <Button
                type="button"
                variant="outline"
                size="default"
                onClick={() => onOpenChange(false)}
                aria-label="Close navigation menu"
                className="gap-2"
              >
                <span>Close</span>
                <X aria-hidden="true" className="size-4" />
              </Button>
            </Container>
          </header>

          <main className="flex flex-1 flex-col">
            <Container width="wide" className="py-section-compact">
              <Link
                href="/"
                onClick={onNavigate}
                className="group inline-flex items-center gap-3 font-heading text-3xl font-semibold tracking-tight text-primary outline-none transition-colors hover:text-primary/80 focus-visible:rounded-md focus-visible:ring-2 focus-visible:ring-ring sm:text-4xl"
              >
                Home
                <ArrowRight
                  aria-hidden="true"
                  className="size-6 transition-transform group-hover:translate-x-1"
                />
              </Link>

              <nav aria-label="Main navigation" className="mt-10 lg:mt-12">
                <ul className="grid grid-cols-1 gap-x-8 gap-y-9 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                  {navigationCategories.map((category) => (
                    <li key={category.title}>
                      <h2 className="mb-4 font-heading text-sm font-semibold tracking-[0.14em] text-accent-foreground uppercase">
                        {category.title}
                      </h2>
                      <ul className="flex flex-col items-start gap-3">
                        {category.items.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              onClick={onNavigate}
                              className="text-base leading-relaxed text-muted-foreground outline-none transition-colors hover:text-primary focus-visible:rounded-sm focus-visible:text-primary focus-visible:ring-2 focus-visible:ring-ring sm:text-[0.95rem]"
                            >
                              {item.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </li>
                  ))}
                </ul>
              </nav>
            </Container>
          </main>

          <footer className="mt-auto border-t border-border bg-muted/50">
            <Container width="wide" className="py-6 sm:py-8">
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:items-center">
                <Link
                  href="/parent-portal"
                  onClick={onNavigate}
                  className="font-medium text-primary outline-none hover:underline focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Parent Result & Payment Access
                </Link>

                <div>
                  <p className="mb-2 text-sm font-medium text-foreground">
                    Social profiles
                  </p>
                  <ul
                    aria-label="Social profile placeholders"
                    className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-muted-foreground"
                  >
                    {["Facebook", "Instagram", "YouTube"].map((platform) => (
                      <li key={platform}>
                        <a
                          href="#"
                          aria-disabled="true"
                          tabIndex={-1}
                          onClick={(event) => event.preventDefault()}
                          className="pointer-events-none"
                        >
                          {platform}
                        </a>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-1 text-xs text-muted-foreground">
                    Official social links will be added here.
                  </p>
                </div>

                <div className="sm:col-span-2 lg:col-span-1 lg:justify-self-end">
                  <Button
                    type="button"
                    variant="outline"
                    aria-pressed={isDark}
                    onClick={onToggleTheme}
                    className="gap-2"
                  >
                    {isDark ? (
                      <Sun aria-hidden="true" className="size-4" />
                    ) : (
                      <Moon aria-hidden="true" className="size-4" />
                    )}
                    {isDark ? "Light theme" : "Dark theme"}
                  </Button>
                </div>
              </div>
              <Separator className="my-5" />
              <p className="text-xs text-muted-foreground">
                School information and social profile details will be published
                as they become available.
              </p>
            </Container>
          </footer>
        </div>
      </DialogContent>
    </Dialog>
  );
}

export { NavigationOverlay };
