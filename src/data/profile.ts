export interface Profile {
  name: string;
  role: string;
  company: string;
  location: string;
  email: string;
  github: string;
  linkedin: string;
  education: string;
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
  education: "B.S. Information Science & Technology (HCI/UX & Business) · Missouri S&T",
  headline: "Enterprise systems architecture, paired with product-level craft.",
  bio: "Ten years building distributed web platforms and practical AI workflows across Equifax, Southwest Airlines, Best Buy, and Bayer, grounded in a background in HCI/UX. Outside work, I build native Apple software and developer tools.",
};
