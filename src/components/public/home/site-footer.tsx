import Link from "next/link";

import { Container } from "@/components/shared/container";

const schoolLinks = [
  { label: "Home", href: "/" },
  { label: "About us", href: "#welcome" },
  { label: "Academics", href: "#academics" },
  { label: "Board of Governance", href: "#governance" },
  { label: "Student Life", href: "#student-life" },
  { label: "News & Achievements", href: "#news" },
  { label: "Photo Gallery", href: "#gallery" },
] as const;

const footerLinkClass =
  "outline-none transition-colors hover:text-background focus-visible:rounded-sm focus-visible:ring-2 focus-visible:ring-background";

function SiteFooter() {
  return (
    <footer id="contact" className="w-full bg-foreground text-background">
      <Container width="wide" className="py-12 sm:py-14 lg:py-16">
        <div className="grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-[1.25fr_1fr_1fr_1.1fr] lg:gap-12">
          <div>
            <p className="font-heading text-2xl font-semibold tracking-tight">
              Adarsh School
            </p>
            <p className="mt-1 text-sm text-background/70" lang="bn">
              আদর্শ স্কুল
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-background/75">
              School introduction and identity details will be updated with
              approved information.
            </p>
            <div className="mt-6">
              <p className="mb-3 text-xs font-semibold tracking-[0.12em] text-background/80 uppercase">
                Social profiles
              </p>
              <ul className="flex flex-wrap gap-x-4 gap-y-2 text-sm text-background/70">
                {["Facebook", "Instagram", "YouTube"].map((platform) => (
                  <li key={platform}>
                    <span aria-disabled="true">{platform}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 text-xs text-background/55">
                Official social links will be added here.
              </p>
            </div>
          </div>

          <nav aria-label="School links">
            <h2 className="mb-4 text-sm font-semibold tracking-wide text-background/90">
              Explore
            </h2>
            <ul className="flex flex-col items-start gap-3 text-sm text-background/70">
              {schoolLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className={footerLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Admissions links">
            <h2 className="mb-4 text-sm font-semibold tracking-wide text-background/90">
              Admissions
            </h2>
            <ul className="flex flex-col items-start gap-3 text-sm text-background/70">
              <li>
                <Link href="#admissions" className={footerLinkClass}>
                  Admission information
                </Link>
              </li>
              <li>
                <Link href="/admissions/process" className={footerLinkClass}>
                  Admission process
                </Link>
              </li>
              <li>
                <Link href="/admissions/apply" className={footerLinkClass}>
                  Apply online
                </Link>
              </li>
            </ul>
          </nav>

          <div>
            <h2 className="mb-4 text-sm font-semibold tracking-wide text-background/90">
              Contact
            </h2>
            <address className="flex flex-col gap-3 text-sm leading-relaxed text-background/70 not-italic">
              <span>Address: to be confirmed</span>
              <span>Phone: to be confirmed</span>
              <span>Email: to be confirmed</span>
            </address>
          </div>
        </div>

        <div className="mt-10 border-t border-background/15 pt-5">
          <p className="text-xs leading-relaxed text-background/55">
            School-specific copy, governance details, dates, contact information
            and photographs are placeholders pending confirmation.
          </p>
        </div>
      </Container>
    </footer>
  );
}

export { SiteFooter };
