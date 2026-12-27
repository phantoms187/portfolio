export const projects = [
  {
    id: "habit",
    title: "Habit",
    featured: true,
    description:
      "Built a daily planner with a React web app and a Kotlin Android client that share a Rails API and PostgreSQL database. Documented UI components in Storybook and tested them with Jest.",
    summary:
      "A habit tracker app with a daily dashboard, a schedule, and habits you can follow day to day.",
    stack: [
      "React",
      "Kotlin",
      "Android",
      "Ruby on Rails",
      "PostgreSQL",
      "Storybook",
      "Jest",
      "Vite",
      "Clerk",
      "styled-components",
    ],
    details: [
      "Daily dashboard with todos, schedule items, and notes",
      "React web app and Kotlin Android client sharing one Rails API",
      "PostgreSQL database behind the Rails API",
      "UI components documented in Storybook and tested with Jest",
      "Sign-in with Clerk",
      "Native Kotlin client for BOOX Note Air 6 C",
    ],
    links: [
      {
        label: "Live demo",
        href: "https://habit.dwdavis187.dev/api/habit-demo",
      },
      {
        label: "Source",
        href: "https://github.com/phantoms187/habit",
      },
    ],
    note: "Live demo signs you into a shared Habit demo account. Use a browser that is signed out of Habit.",
  },
];
