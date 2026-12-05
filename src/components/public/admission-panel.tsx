"use client";

import Link from "next/link";
import { ArrowUpRight, MapPin, Phone } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

type AdmissionPanelProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: () => void;
};

const admissionLinks = [
  { label: "Admission Process", href: "/admissions/process" },
  { label: "Apply Online", href: "/admissions/apply" },
  { label: "Admission Requirements", href: "/admissions/requirements" },
  { label: "Admission Test Information", href: "/admissions/test" },
];

function AdmissionPanel({
  open,
  onOpenChange,
  onNavigate,
}: AdmissionPanelProps) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        showCloseButton
        aria-describedby="admission-panel-description"
        className="h-dvh gap-0 overflow-y-auto p-0 data-[side=right]:w-[min(100vw,42rem)] data-[side=right]:sm:max-w-none"
      >
        <SheetHeader className="border-b border-border px-6 py-6 pr-16 sm:px-8">
          <SheetTitle className="font-heading text-2xl font-semibold tracking-tight">
            Admissions
          </SheetTitle>
          <SheetDescription id="admission-panel-description">
            Learn about joining Adarsh School. Detailed information is being
            prepared.
          </SheetDescription>
        </SheetHeader>

        <div className="flex flex-col gap-7 px-6 py-6 sm:px-8">
          <nav aria-label="Admissions navigation">
            <ul className="flex flex-col gap-1">
              {admissionLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    className="group flex min-h-11 items-center justify-between rounded-md px-3 py-2 font-medium text-foreground outline-none transition-colors hover:bg-muted focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    {item.label}
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-4 text-muted-foreground transition-colors group-hover:text-primary"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <Separator />

          <section aria-labelledby="contact-information-heading">
            <h2
              id="contact-information-heading"
              className="mb-4 font-heading text-lg font-semibold text-foreground"
            >
              Contact Information
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              <InfoCard icon={MapPin} title="School Address">
                Address details will be added soon.
              </InfoCard>
              <InfoCard icon={Phone} title="Phone and Email">
                Phone: to be announced. Email: to be announced.
              </InfoCard>
            </div>
          </section>

          <section aria-labelledby="location-heading">
            <h2
              id="location-heading"
              className="mb-3 font-heading text-lg font-semibold text-foreground"
            >
              Location / Map
            </h2>
            <div
              role="img"
              aria-label="School location map placeholder"
              className="flex aspect-[16/8] items-center justify-center rounded-lg border border-dashed border-border bg-muted px-4 text-center text-sm text-muted-foreground"
            >
              School location map will be added when the address is confirmed.
            </div>
          </section>

          <section aria-labelledby="contact-form-heading">
            <h2
              id="contact-form-heading"
              className="mb-2 font-heading text-lg font-semibold text-foreground"
            >
              Contact Form
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
              The contact form is not available yet. Please check back for
              updates.
            </p>
            <form
              onSubmit={(event) => event.preventDefault()}
              aria-label="Contact form placeholder"
              className="grid gap-3 sm:grid-cols-2"
            >
              <label className="grid gap-1.5 text-sm font-medium text-foreground">
                Name
                <input
                  type="text"
                  disabled
                  placeholder="Coming soon"
                  className="h-10 rounded-md border border-input bg-background px-3 text-sm font-normal text-muted-foreground disabled:cursor-not-allowed disabled:opacity-70"
                />
              </label>
              <label className="grid gap-1.5 text-sm font-medium text-foreground">
                Email
                <input
                  type="email"
                  disabled
                  placeholder="Coming soon"
                  className="h-10 rounded-md border border-input bg-background px-3 text-sm font-normal text-muted-foreground disabled:cursor-not-allowed disabled:opacity-70"
                />
              </label>
              <label className="grid gap-1.5 text-sm font-medium text-foreground sm:col-span-2">
                Message
                <textarea
                  disabled
                  placeholder="Coming soon"
                  rows={3}
                  className="resize-none rounded-md border border-input bg-background px-3 py-2 text-sm font-normal text-muted-foreground disabled:cursor-not-allowed disabled:opacity-70"
                />
              </label>
              <div className="sm:col-span-2">
                <Button type="button" disabled>
                  Contact form coming soon
                </Button>
              </div>
            </form>
          </section>
        </div>
      </SheetContent>
    </Sheet>
  );
}

type InfoCardProps = {
  icon: typeof MapPin;
  title: string;
  children: string;
};

function InfoCard({ icon: Icon, title, children }: InfoCardProps) {
  return (
    <div className="rounded-lg border border-border bg-card p-4">
      <div className="mb-2 flex items-center gap-2 text-primary">
        <Icon aria-hidden="true" className="size-4" />
        <h3 className="text-sm font-semibold text-card-foreground">{title}</h3>
      </div>
      <p className="text-sm leading-relaxed text-muted-foreground">{children}</p>
    </div>
  );
}

export { AdmissionPanel };
