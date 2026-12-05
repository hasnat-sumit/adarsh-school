export const academicPages = [
  {
    title: "Primary Section",
    eyebrow: "Classes 1–5",
    description:
      "An overview of the primary section will be added after the school confirms its learning approach, programme details and class information.",
    image: "/images/classroom-placeholder.webp",
    imageAlt: "Illustrative placeholder photograph of a teacher guiding students in a classroom",
    href: "/academics/primary",
  },
  {
    title: "Secondary Section",
    eyebrow: "Classes 6–10",
    description:
      "Learn about the secondary pathway. The current launch supports Classes 6–8; Classes 9–10 are shown for future expansion.",
    image: "/images/adarsh-campus-placeholder.webp",
    imageAlt: "Illustrative placeholder photograph of students on a green school campus",
    href: "/academics/secondary",
  },
  {
    title: "Curriculum",
    eyebrow: "Learning framework",
    description:
      "The approved curriculum, subjects and learning framework will be published when confirmed by the school.",
    image: "/images/classroom-placeholder.webp",
    imageAlt: "Illustrative placeholder photograph of classroom learning",
    href: "/academics/curriculum",
  },
  {
    title: "Academic Calendar",
    eyebrow: "Dates to be announced",
    description:
      "Term dates, holidays and examination periods will be added from the approved school calendar.",
    image: "/images/school-event-placeholder.webp",
    imageAlt: "Illustrative placeholder photograph of a school gathering",
    href: "/academics/academic-calendar",
  },
  {
    title: "Daily Schedule",
    eyebrow: "Times to be confirmed",
    description:
      "The school timetable and daily timings will be published after they are officially confirmed.",
    image: "/images/student-life-placeholder.webp",
    imageAlt: "Illustrative placeholder photograph of students outdoors",
    href: "/academics/daily-schedule",
  },
] as const;

export const curriculumTopics = [
  {
    title: "Subjects and syllabus",
    description:
      "Approved subject lists, syllabus and curriculum references will be added here.",
  },
  {
    title: "Teaching and learning",
    description:
      "The school’s confirmed teaching approach and classroom practices will be described here.",
  },
  {
    title: "Assessment",
    description:
      "Assessment formats, reporting and related guidance are pending school confirmation.",
  },
  {
    title: "Learning resources",
    description:
      "Information about approved learning materials and resources will be added when available.",
  },
] as const;

export const calendarItems = [
  { title: "Academic term dates", date: "To be announced" },
  { title: "School holidays", date: "To be announced" },
  { title: "Assessments and examinations", date: "To be announced" },
  { title: "School events", date: "To be announced" },
] as const;

export const scheduleItems = [
  { title: "Arrival and registration", time: "To be confirmed" },
  { title: "Learning sessions", time: "To be confirmed" },
  { title: "Break periods", time: "To be confirmed" },
  { title: "End of school day", time: "To be confirmed" },
] as const;

export const academicFooterLinks = [
  { label: "Academics", href: "/academics" },
  { label: "Primary Section", href: "/academics/primary" },
  { label: "Secondary Section", href: "/academics/secondary" },
  { label: "Curriculum", href: "/academics/curriculum" },
  { label: "Academic Calendar", href: "/academics/academic-calendar" },
  { label: "Daily Schedule", href: "/academics/daily-schedule" },
] as const;
