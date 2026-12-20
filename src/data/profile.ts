export interface Profile {
  name: string;
  role: string;
  company: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  headline: string;
  bio: string;
}

export const profile: Profile = {
  name: "Tylor Brom",
  role: "Software Engineer",
  company: "Equifax",
  location: "St. Louis, MO",
  email: "tylorbrom@gmail.com",
  github: "https://github.com/tbrom",
  linkedin: "https://www.linkedin.com/in/tylorbrom/",
  headline: "Software Engineer in St. Louis.",
  bio: "Ten years working on large-scale web systems and AI engineering workflows across Equifax, Southwest Airlines, Best Buy, and Bayer, with a background in HCI and UX. Outside work, I build native Apple apps and developer tools.",
};
