export const studentLifePages = [
  {
    title: "Extracurricular Activities",
    eyebrow: "Activities and clubs",
    description:
      "Explore activity topics including Chess, Rubik's Cube, Sudoku, Debating Club and English Club. Availability and programme details are placeholders pending school confirmation.",
    image: "/images/student-life-placeholder.webp",
    imageAlt: "Illustrative placeholder photograph of students taking part in an outdoor activity",
    href: "/student-life/extracurricular-activities",
  },
  {
    title: "Hifz-ul-Quran Programme",
    eyebrow: "Dedicated programme page",
    description:
      "Read about the programme when the school confirms its purpose, participation information and schedule.",
    image: "/images/classroom-placeholder.webp",
    imageAlt: "Illustrative placeholder photograph of a teacher guiding students in a classroom",
    href: "/student-life/hifz-ul-quran",
  },
  {
    title: "School Events",
    eyebrow: "Events and notices",
    description:
      "Event dates, announcements and highlights will be published when confirmed by the school.",
    image: "/images/school-event-placeholder.webp",
    imageAlt: "Illustrative placeholder photograph of a school gathering",
    href: "/student-life/school-events",
  },
  {
    title: "Photo Gallery",
    eyebrow: "Illustrative photographs",
    description:
      "Browse locally stored placeholder imagery until approved Adarsh School photographs are available.",
    image: "/images/adarsh-campus-placeholder.webp",
    imageAlt: "Illustrative placeholder photograph of a leafy school campus",
    href: "/student-life/gallery",
  },
] as const;

export const activityTopics = [
  {
    title: "Chess",
    description:
      "Availability, supervision, participation information and schedule are pending school confirmation.",
  },
  {
    title: "Rubik's Cube",
    description:
      "Activity details and information about any related club or sessions will be added when confirmed.",
  },
  {
    title: "Sudoku",
    description:
      "The school will confirm whether this activity is offered and provide approved programme details.",
  },
  {
    title: "Debating Club",
    description:
      "Club availability, participation and meeting information are placeholders pending confirmation.",
  },
  {
    title: "English Club",
    description:
      "A school-approved description and information about participation will be added when available.",
  },
] as const;

export const eventTopics = [
  {
    title: "Event announcements",
    category: "Announcements",
    summary: "Event information will be published here after dates and details are confirmed.",
    date: "Date to be announced",
    image: "/images/school-event-placeholder.webp",
    imageAlt: "Illustrative placeholder photograph of a school performance",
  },
  {
    title: "School calendar",
    category: "Calendar",
    summary: "Approved event dates will be added from the school's confirmed calendar.",
    date: "Dates to be announced",
    image: "/images/adarsh-campus-placeholder.webp",
    imageAlt: "Illustrative placeholder photograph of a leafy school campus",
  },
  {
    title: "Event photographs",
    category: "Highlights",
    summary: "Approved event highlights and photographs will be added when available.",
    date: "Updates to come",
    image: "/images/student-life-placeholder.webp",
    imageAlt: "Illustrative placeholder photograph of students outdoors",
  },
] as const;

export const studentGalleryItems = [
  {
    id: "classroom",
    src: "/images/classroom-placeholder.webp",
    alt: "Illustrative placeholder photograph of students learning in a classroom",
    caption: "Classroom learning - illustrative placeholder",
    objectPosition: "center",
  },
  {
    id: "student-activity",
    src: "/images/student-life-placeholder.webp",
    alt: "Illustrative placeholder photograph of students taking part in an outdoor activity",
    caption: "Student activities - illustrative placeholder",
    objectPosition: "center",
  },
  {
    id: "school-event",
    src: "/images/school-event-placeholder.webp",
    alt: "Illustrative placeholder photograph of a school gathering",
    caption: "School event - illustrative placeholder",
    objectPosition: "center",
  },
  {
    id: "campus",
    src: "/images/adarsh-campus-placeholder.webp",
    alt: "Illustrative placeholder photograph of a leafy school campus",
    caption: "Campus life - illustrative placeholder",
    objectPosition: "center",
  },
  {
    id: "classroom-community",
    src: "/images/classroom-placeholder.webp",
    alt: "Illustrative placeholder photograph of a teacher guiding students",
    caption: "Learning community - illustrative placeholder",
    objectPosition: "left center",
  },
  {
    id: "outdoor-community",
    src: "/images/student-life-placeholder.webp",
    alt: "Illustrative placeholder photograph of students participating outdoors",
    caption: "School community - illustrative placeholder",
    objectPosition: "right center",
  },
] as const;

export const studentLifeNavLinks = [
  { label: "Student Life", href: "/student-life" },
  { label: "Activities & Clubs", href: "/student-life/extracurricular-activities" },
  { label: "Hifz-ul-Quran", href: "/student-life/hifz-ul-quran" },
  { label: "School Events", href: "/student-life/school-events" },
  { label: "Gallery", href: "/student-life/gallery" },
] as const;
