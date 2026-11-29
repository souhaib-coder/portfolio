import type { CertificationData } from "@/types";

/**
 * Certifications: the section, its filters, the spotlight and the AI assistant
 * update automatically. Only add certifications you hold.
 *
 * Files live in /public/certifications. To add a verification link, fill
 * `credentialUrl` ("Verify credential" button appears automatically).
 *
 * Fields: title, issuer, date ("2026-03"), category ("AI / ML" | "Data" | "Cloud" | "Programming" | "Other"),
 * skills, credentialId?, credentialUrl?, image? (badge/logo), certificateFile? (PDF or image),
 * featured? (the first featured one goes in the spotlight).
 */
export const certifications: CertificationData[] = [
  {
    title: "AWS Academy Graduate — Data Engineering",
    issuer: "AWS Academy",
    category: "Cloud",
    skills: ["AWS", "Data Engineering", "Cloud"],
    featured: true,
    image: "/certifications/aws-academy-data-engineering.png",
  },
  {
    title: "AWS Academy Cloud Foundations",
    issuer: "AWS Academy",
    date: "2026-05",
    category: "Cloud",
    skills: ["AWS Architecture", "AWS Cloud", "AWS Core Services"],
    credentialId: "7bbfc43c-0221-4b8e-aa29-aa34ff0a7ec0",
    credentialUrl: "https://www.credly.com/badges/7bbfc43c-0221-4b8e-aa29-aa34ff0a7ec0",
    image: "/certifications/aws-academy-cloud-foundations.png",
  },
  {
    title: "AWS Academy Cloud Security Foundations",
    issuer: "AWS Academy",
    date: "2026-05",
    category: "Cloud",
    skills: ["AWS", "AWS Cloud Security", "Cloud Security"],
    credentialId: "4ae60b6a-fc97-4706-918d-e51b2495fa04",
    credentialUrl: "https://www.credly.com/badges/4ae60b6a-fc97-4706-918d-e51b2495fa04",
    image: "/certifications/aws-academy-cloud-security-foundations.png",
  },
  {
    title: "Python for Data Science, AI & Development",
    issuer: "IBM · Coursera",
    date: "2025-02",
    category: "Programming",
    skills: ["Python", "Data Science", "AI"],
    credentialId: "MEO9K2ZHN0I5",
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/MEO9K2ZHN0I5",
    image: "/certifications/ibm-logo.png",
  },
  {
    title: "Intermediate Python",
    issuer: "DataCamp",
    date: "2026-01",
    category: "Programming",
    skills: ["Python", "Matplotlib", "pandas"],
    credentialUrl:
      "https://www.datacamp.com/completed/statement-of-accomplishment/course/ebfa50006a4cf22c60f4efff338ce2d3d7cb58a6",
    image: "/certifications/datacamp-intermediate-python.png",
  },
  {
    title: "Data Manipulation with pandas",
    issuer: "DataCamp",
    date: "2026-01",
    category: "Data",
    skills: ["Python", "pandas", "Data Manipulation"],
    credentialUrl:
      "https://www.datacamp.com/completed/statement-of-accomplishment/course/6dfa28d46b45b684c975094ac7ac92e4cddc14f7",
    image: "/certifications/datacamp-pandas.png",
  },
  {
    title: "Tools of the Trade: Linux and SQL",
    issuer: "Google · Coursera",
    date: "2024-11",
    category: "Programming",
    skills: ["Linux", "SQL"],
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/5ZFZNPZYYSUX",
    image: "/certifications/google-logo.png",
  },
  {
    title: "SQL: A Practical Introduction for Querying Databases",
    issuer: "IBM · Coursera",
    date: "2024-11",
    category: "Data",
    skills: ["SQL", "Relational Databases"],
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/TVBTOYUWA86E",
    image: "/certifications/ibm-logo.png",
  },
  {
    title: "C for Everyone, Part 1: Programming Fundamentals",
    issuer: "University of California, Santa Cruz · Coursera",
    date: "2024-11",
    category: "Programming",
    skills: ["C", "Programming Fundamentals"],
    credentialUrl: "https://www.coursera.org/account/accomplishments/verify/94HN3WNECDMC",
    image: "/certifications/ucsc-logo.png",
  },
  {
    title: "Introduction to Data Science",
    issuer: "Cisco Networking Academy",
    date: "2024-08",
    category: "Data",
    skills: ["Data Science", "Data Analysis"],
    image: "/certifications/cisco-intro-data-science.png",
  },
  {
    title: "Cybersecurity Bootcamp",
    issuer: "Akasec",
    date: "2024-10",
    category: "Other",
    skills: ["Cybersecurity"],
    image: "/certifications/akasec-logo.png",
  },
];
