export const experience = [
  {
    id: "alterra",
    company: "Alterra Mountain Company",
    role: "Full-Stack Engineer",
    dates: "Apr 2022 – Sep 2026",
    highlights: [
      "Co-developed a CSV import using Sidekiq and Redis to process group orders of 30k+ season passes and create individual profiles so passholders could track usage. Replacing manual entry saved an estimated $100K a year in customer service labor.",
      "Built the promotions engine for Ikon Pass and the admin pages staff use to configure discount codes, percentage discounts, targeted offers, campaign dates and customer eligibility rules.",
      "Integrated Google Pay into checkout through Gr4vy, implementing both the customer-facing payment flow and the backend changes needed to process payments.",
      "Owned Datadog setup and maintenance for the team as part of a company-wide rollout. Configured real user monitoring (RUM), logging, dashboards and alerts routed through PagerDuty.",
      "Wrote Datadog training materials and coached a teammate on troubleshooting production issues.",
      "Helped migrate React from styled-components to Panda CSS and reviewed GitHub pull requests.",
      "Configured and maintained CircleCI pipelines for CI/CD, Snyk vulnerability scans and Dependabot updates.",
      "Built features with React, Next.js and Rails, using Active Record for PostgreSQL access and Redis for caching.",
      "Maintained automated test suites with Jest, Cypress, RSpec and Capybara on a five-person Kanban team.",
    ],
  },
  {
    id: "amazon-sde",
    company: "Amazon",
    role: "Software Development Engineer",
    dates: "Feb 2021 – Apr 2022",
    highlights: [
      "Helped build a production system that automatically added measurement lines to furniture product images, a task previously performed by artists. Used Python, PyTorch and proprietary 3D modeling software.",
      "Developed and maintained software for the Home & Garden furniture team using Java and React with JSX. Used AWS Lambda and EC2 and configured and maintained access permissions in AWS IAM.",
    ],
  },
  {
    id: "amazon-intern",
    company: "Amazon",
    role: "Software Development Engineering Intern",
    dates: "Sep 2020 – Dec 2020",
    highlights: [
      "Contributed to the Home & Garden furniture team and returned to the same team as a full-time engineer.",
    ],
  },
  {
    id: "tokyo-electron",
    company: "Tokyo Electron",
    role: "Field Service Engineer",
    dates: "Jun 2017 – Sep 2020",
    highlights: [
      "Led teams of four people supporting semiconductor manufacturing at Intel.",
      "Programmed equipment, automated setup, installed software updates and debugged software issues.",
      "Installed, maintained and removed chip manufacturing equipment. Diagnosed faults and performed repairs.",
    ],
  },
];

export const education = [
  {
    id: "pdx",
    degree: "M.S. in Computer Science",
    school: "Portland State University, Portland, OR",
    year: "2020",
  },
  {
    id: "usf",
    degree: "B.S. in Electrical Engineering",
    school: "University of South Florida, Tampa, FL",
    year: "2013",
  },
];
