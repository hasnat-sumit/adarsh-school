import type { ReactNode } from "react";
import Link from "next/link";

import { studentLifeNavLinks } from "@/components/public/student-life/student-life-data";
import { Container } from "@/components/shared/container";

type StudentLifePageFrameProps = {
  title: string;
  description: string;
  currentPage: string;
  children: ReactNode;
};

function StudentLifePageFrame({
  title,
  description,
  currentPage,
  children,
}: StudentLifePageFrameProps) {
  return (
    <>
      <main>
        <header className="w-full border-b border-border/70 bg-muted">
          <Container width="wide" className="py-8 sm:py-10 lg:py-12">
            <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted-foreground">
              <ol className="flex flex-wrap items-center gap-2">
                <li><Link href="/" className="hover:text-primary">Home</Link></li>
                <li aria-hidden="true">/</li>
                <li>
                  {currentPage === "Student Life" ? (
                    <span aria-current="page" className="font-medium text-foreground">Student Life</span>
                  ) : (
                    <Link href="/student-life" className="hover:text-primary">Student Life</Link>
                  )}
                </li>
                {currentPage !== "Student Life" && (
                  <>
                    <li aria-hidden="true">/</li>
                    <li aria-current="page" className="font-medium text-foreground">{currentPage}</li>
                  </>
                )}
              </ol>
            </nav>
            <p className="text-sm font-semibold tracking-[0.14em] text-accent-foreground uppercase">Student Life</p>
            <h1 className="mt-2 max-w-4xl font-heading text-4xl leading-tight font-semibold tracking-tight text-text-primary sm:text-5xl lg:text-6xl">
              {title}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-text-secondary sm:text-lg">{description}</p>
            <nav aria-label="Student Life pages" className="mt-7">
              <ul className="flex flex-wrap gap-2">
                {studentLifeNavLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={currentPage === link.label ? "page" : undefined}
                      className={`inline-flex rounded-full border px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-ring ${
                        currentPage === link.label
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-border bg-background text-muted-foreground hover:border-primary/40 hover:text-primary"
                      }`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </Container>
        </header>
        {children}
      </main>

      <footer className="w-full bg-foreground text-background">
        <Container width="wide" className="py-10 sm:py-12">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr] lg:gap-12">
            <div>
              <p className="font-heading text-2xl font-semibold tracking-tight">Adarsh School</p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-background/70">
                Student life information and contact details will be updated with approved content.
              </p>
            </div>
            <nav aria-label="Student Life footer navigation">
              <h2 className="mb-4 text-sm font-semibold text-background/90">Student Life</h2>
              <ul className="grid gap-2 text-sm text-background/70">
                {studentLifeNavLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="transition-colors hover:text-background focus-visible:rounded-sm focus-visible:outline-2 focus-visible:outline-background">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h2 className="mb-4 text-sm font-semibold text-background/90">Contact</h2>
              <address className="grid gap-2 text-sm leading-relaxed text-background/70 not-italic">
                <span>Address: to be confirmed</span>
                <span>Phone: to be confirmed</span>
                <span>Email: to be confirmed</span>
              </address>
            </div>
          </div>
        </Container>
      </footer>
    </>
  );
}

export { StudentLifePageFrame };
