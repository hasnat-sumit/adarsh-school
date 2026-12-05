export const academicSections = [
  {
    number: "01",
    title: "Primary Section",
    classes: "Classes 1–5",
    description:
      "An introduction to the school’s primary learning pathway. Approved curriculum and programme details will be added here.",
    image: "/images/classroom-placeholder.webp",
    imageAlt:
      "Illustrative placeholder photograph of a teacher guiding students in a classroom",
    href: "/academics/primary",
    status: "Current launch section",
  },
  {
    number: "02",
    title: "Secondary Section",
    classes: "Classes 6–10",
    description:
      "Explore the school’s secondary pathway. The current launch supports Classes 6–8, with Classes 9–10 shown for future expansion.",
    image: "/images/adarsh-campus-placeholder.webp",
    imageAlt:
      "Illustrative placeholder photograph of students walking across a leafy campus",
    href: "/academics/secondary",
    status: "Current launch: Classes 6–8",
  },
] as const;

export const schoolValues = [
  {
    number: "01",
    title: "Academic Excellence",
    description:
      "Curriculum, learning standards and student support details will be added when approved.",
  },
  {
    number: "02",
    title: "Holistic Development",
    description:
      "Approved information about opportunities beyond the classroom will be added here.",
  },
  {
    number: "03",
    title: "Caring Community",
    description:
      "A school-approved description of the student and family community will be added here.",
  },
  {
    number: "04",
    title: "Safe & Supportive Environment",
    description:
      "Verified information about student wellbeing and campus support will be added here.",
  },
] as const;

export const governanceMembers = [
  { number: "01", name: "Board Member Placeholder 01" },
  { number: "02", name: "Board Member Placeholder 02" },
  { number: "03", name: "Board Member Placeholder 03" },
] as const;

export const studentLifeItems = [
  {
    number: "01",
    title: "Extracurricular Activities",
    description:
      "Activity details and approved photographs will be added as they are confirmed.",
    image: "/images/student-life-placeholder.webp",
    imageAlt:
      "Illustrative placeholder photograph of students taking part in an outdoor activity",
    href: "/student-life/activities",
  },
  {
    number: "02",
    title: "Hifz-ul-Quran Programme",
    description:
      "The school-approved programme description and participation information will be added here.",
    image: "/images/classroom-placeholder.webp",
    imageAlt:
      "Illustrative placeholder photograph of a teacher guiding students in a classroom",
    href: "/student-life/hifz",
  },
  {
    number: "03",
    title: "School Events",
    description:
      "Event highlights and dates will be added after they are confirmed.",
    image: "/images/school-event-placeholder.webp",
    imageAlt: "Illustrative placeholder photograph of a school performance",
    href: "/student-life/events",
  },
] as const;

export const newsItems = [
  {
    category: "Latest news",
    title: "News update placeholder",
    summary: "Add a verified school news item here.",
    date: "Date to be announced",
    image: "/images/adarsh-campus-placeholder.webp",
    imageAlt: "Illustrative placeholder photograph of a leafy school campus",
  },
  {
    category: "Announcement",
    title: "Announcement placeholder",
    summary: "Add an approved announcement and its publication date here.",
    date: "Date to be announced",
    image: "/images/classroom-placeholder.webp",
    imageAlt: "Illustrative placeholder photograph of classroom learning",
  },
  {
    category: "Achievement",
    title: "Student achievement placeholder",
    summary: "Add a verified achievement with the appropriate permissions.",
    date: "Date to be announced",
    image: "/images/school-event-placeholder.webp",
    imageAlt: "Illustrative placeholder photograph of a school performance",
  },
] as const;

export const galleryItems = [
  {
    id: "classroom",
    src: "/images/classroom-placeholder.webp",
    alt: "Illustrative placeholder photograph of a teacher guiding students in a classroom",
    caption: "Classroom learning · Illustrative placeholder",
    objectPosition: "center",
  },
  {
    id: "student-life",
    src: "/images/student-life-placeholder.webp",
    alt: "Illustrative placeholder photograph of students taking part in an outdoor activity",
    caption: "Student life · Illustrative placeholder",
    objectPosition: "center",
  },
  {
    id: "school-event",
    src: "/images/school-event-placeholder.webp",
    alt: "Illustrative placeholder photograph of students taking part in a school event",
    caption: "School event · Illustrative placeholder",
    objectPosition: "center",
  },
  {
    id: "campus",
    src: "/images/adarsh-campus-placeholder.webp",
    alt: "Illustrative placeholder photograph of a leafy school campus",
    caption: "Campus life · Illustrative placeholder",
    objectPosition: "center",
  },
  {
    id: "learning-community",
    src: "/images/classroom-placeholder.webp",
    alt: "Illustrative placeholder photograph of a teacher and students learning together",
    caption: "Learning community · Illustrative placeholder",
    objectPosition: "left center",
  },
  {
    id: "school-community",
    src: "/images/student-life-placeholder.webp",
    alt: "Illustrative placeholder photograph of students participating in an outdoor activity",
    caption: "School community · Illustrative placeholder",
    objectPosition: "right center",
  },
] as const;
