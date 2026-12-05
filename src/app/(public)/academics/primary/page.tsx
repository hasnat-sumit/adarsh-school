import type { Metadata } from "next";

import { AcademicLevelPage } from "@/components/public/academics/academic-level-page";

export const metadata: Metadata = {
  title: "Primary Section | Adarsh School",
  description: "Placeholder information for Adarsh School Primary Section, Classes 1-5.",
};

export default function PrimarySectionPage() {
  return (
    <AcademicLevelPage
      pageLabel="Primary Section"
      title="Primary Section"
      classRange="Classes 1-5"
      description="Primary section information for Adarsh School. School-approved programme and learning details will be added when available."
      availability="The primary section covers Classes 1-5. Detailed information about the section is pending school confirmation."
      image="/images/classroom-placeholder.webp"
      imageAlt="Illustrative placeholder photograph of classroom learning"
    />
  );
}
