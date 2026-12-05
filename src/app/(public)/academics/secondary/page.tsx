import type { Metadata } from "next";

import { AcademicLevelPage } from "@/components/public/academics/academic-level-page";

export const metadata: Metadata = {
  title: "Secondary Section | Adarsh School",
  description: "Placeholder information for Adarsh School Secondary Section, Classes 6-10.",
};

export default function SecondarySectionPage() {
  return (
    <AcademicLevelPage
      pageLabel="Secondary Section"
      title="Secondary Section"
      classRange="Classes 6-10"
      description="Secondary section information for Adarsh School. The currently supported classes and future expansion are clearly identified below."
      availability="The planned range is Classes 6-10. The current launch supports Classes 6-8; Classes 9-10 are included for future expansion."
      image="/images/adarsh-campus-placeholder.webp"
      imageAlt="Illustrative placeholder photograph of students on a green school campus"
    />
  );
}
