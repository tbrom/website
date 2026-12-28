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
  role: "Senior AI Engineer",
  company: "Equifax",
  location: "St. Louis, MO",
  github: "https://github.com/tbrom",
  linkedin: "https://www.linkedin.com/in/tylorbrom/",
  headline: "Frontend architect in St. Louis.",
  bio: "I lead React and TypeScript work on products people depend on: an airline booking flow, a support platform shared by five teams, and now case workflows at Equifax. I have a background in HCI and UX, and I build native Apple apps on the side.",
};
