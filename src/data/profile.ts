export interface Profile {
  name: string;
  role: string;
  company: string;
  location: string;
  github: string;
  linkedin: string;
  headline: string;
  bio: string;
}

export const profile: Profile = {
  name: "Tylor Brom",
  role: "Senior Software Engineer",
  company: "Equifax Workforce Solutions",
  location: "St. Louis, MO",
  github: "https://github.com/tbrom",
  linkedin: "https://www.linkedin.com/in/tylorbrom/",
  headline: "Software architect and engineer in St. Louis.",
  bio: "I lead React, TypeScript, and full-stack architecture on products people depend on: an airline booking flow, a support platform shared by five teams, and now agent-assisted workflows at Equifax. I have a background in HCI and UX, and I build native Apple apps on the side.",
};
