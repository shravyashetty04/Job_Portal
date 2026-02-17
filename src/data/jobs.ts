export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  mode: "Remote" | "Hybrid" | "Onsite";
  experience: "Fresher" | "0-1" | "1-3" | "3-5";
  skills: string[];
  source: "LinkedIn" | "Naukri" | "Indeed";
  postedDaysAgo: number;
  salaryRange: string;
  applyUrl: string;
  description: string;
}

export const jobs: Job[] = [
  {
    id: 1,
    title: "SDE Intern",
    company: "Infosys",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Java", "Spring Boot", "SQL"],
    source: "Naukri",
    postedDaysAgo: 0,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://careers.infosys.com/sde-intern",
    description: "Join Infosys as an SDE Intern and work on enterprise-grade Java applications."
  },
  {
    id: 2,
    title: "Graduate Engineer Trainee",
    company: "TCS",
    location: "Mumbai",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["Python", "SQL", "Communication"],
    source: "LinkedIn",
    postedDaysAgo: 1,
    salaryRange: "3–5 LPA",
    applyUrl: "https://careers.tcs.com/get",
    description: "TCS is hiring Graduate Engineer Trainees for its digital transformation division."
  },
  {
    id: 3,
    title: "Frontend Intern",
    company: "Flipkart",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["React", "JavaScript", "CSS", "HTML"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://careers.flipkart.com/frontend-intern",
    description: "Work on Flipkart's customer-facing web applications using React."
  },
  {
    id: 4,
    title: "Junior Backend Developer",
    company: "Razorpay",
    location: "Bangalore",
    mode: "Remote",
    experience: "0-1",
    skills: ["Go", "PostgreSQL", "REST APIs", "Docker"],
    source: "LinkedIn",
    postedDaysAgo: 3,
    salaryRange: "6–10 LPA",
    applyUrl: "https://razorpay.com/jobs/backend-dev",
    description: "Razorpay is looking for a Junior Backend Developer to work on payment infrastructure."
  },
  {
    id: 5,
    title: "QA Intern",
    company: "Wipro",
    location: "Hyderabad",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["Selenium", "Java", "Manual Testing"],
    source: "Naukri",
    postedDaysAgo: 1,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://careers.wipro.com/qa-intern",
    description: "Wipro's QA team is seeking interns to assist with test automation."
  },
  {
    id: 6,
    title: "Data Analyst Intern",
    company: "Swiggy",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Python", "SQL", "Excel", "Tableau"],
    source: "Indeed",
    postedDaysAgo: 4,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://careers.swiggy.com/data-analyst-intern",
    description: "Analyze delivery and customer data to drive business insights at Swiggy."
  },
  {
    id: 7,
    title: "Java Developer (0-1)",
    company: "Cognizant",
    location: "Chennai",
    mode: "Onsite",
    experience: "0-1",
    skills: ["Java", "Spring", "Hibernate", "MySQL"],
    source: "Naukri",
    postedDaysAgo: 2,
    salaryRange: "3–5 LPA",
    applyUrl: "https://careers.cognizant.com/java-dev",
    description: "Cognizant is hiring Java Developers for its banking and financial services vertical."
  },
  {
    id: 8,
    title: "Python Developer (Fresher)",
    company: "Accenture",
    location: "Pune",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Python", "Django", "REST APIs"],
    source: "LinkedIn",
    postedDaysAgo: 5,
    salaryRange: "3–5 LPA",
    applyUrl: "https://accenture.com/careers/python-dev",
    description: "Accenture is hiring Python Developers for its automation and AI practice."
  },
  {
    id: 9,
    title: "React Developer (1-3)",
    company: "Zoho",
    location: "Chennai",
    mode: "Onsite",
    experience: "1-3",
    skills: ["React", "TypeScript", "Redux", "CSS"],
    source: "Naukri",
    postedDaysAgo: 0,
    salaryRange: "6–10 LPA",
    applyUrl: "https://zoho.com/careers/react-dev",
    description: "Zoho is looking for experienced React Developers to build its suite of business applications."
  },
  {
    id: 10,
    title: "SDE Intern",
    company: "Amazon",
    location: "Hyderabad",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["C++", "Data Structures", "Algorithms"],
    source: "LinkedIn",
    postedDaysAgo: 1,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://amazon.jobs/sde-intern-hyd",
    description: "Amazon's Hyderabad office is hiring SDE Interns for its retail technology team."
  },
  {
    id: 11,
    title: "Junior Backend Developer",
    company: "PhonePe",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "0-1",
    skills: ["Java", "Kafka", "Microservices", "Redis"],
    source: "LinkedIn",
    postedDaysAgo: 3,
    salaryRange: "6–10 LPA",
    applyUrl: "https://phonepe.com/careers/backend",
    description: "PhonePe is hiring backend developers to work on its high-scale payments platform."
  },
  {
    id: 12,
    title: "Frontend Intern",
    company: "CRED",
    location: "Bangalore",
    mode: "Remote",
    experience: "Fresher",
    skills: ["React", "Next.js", "Tailwind CSS"],
    source: "LinkedIn",
    postedDaysAgo: 6,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://cred.club/careers/frontend-intern",
    description: "CRED is looking for a Frontend Intern to work on its premium consumer-facing web app."
  },
  {
    id: 13,
    title: "Graduate Engineer Trainee",
    company: "Capgemini",
    location: "Mumbai",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["Java", "SQL", "Agile", "Communication"],
    source: "Naukri",
    postedDaysAgo: 7,
    salaryRange: "3–5 LPA",
    applyUrl: "https://capgemini.com/careers/get",
    description: "Capgemini's GET program offers structured training in enterprise technology."
  },
  {
    id: 14,
    title: "Data Analyst Intern",
    company: "Paytm",
    location: "Noida",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["SQL", "Python", "Power BI"],
    source: "Indeed",
    postedDaysAgo: 3,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://paytm.com/careers/data-analyst",
    description: "Paytm is hiring Data Analyst Interns for its fintech analytics team."
  },
  {
    id: 15,
    title: "Full Stack Developer (1-3)",
    company: "Freshworks",
    location: "Chennai",
    mode: "Hybrid",
    experience: "1-3",
    skills: ["React", "Node.js", "MongoDB", "TypeScript"],
    source: "LinkedIn",
    postedDaysAgo: 1,
    salaryRange: "8–14 LPA",
    applyUrl: "https://freshworks.com/careers/fullstack",
    description: "Freshworks is hiring Full Stack Developers to build SaaS products."
  },
  {
    id: 16,
    title: "DevOps Intern",
    company: "Zomato",
    location: "Gurgaon",
    mode: "Hybrid",
    experience: "Fresher",
    skills: ["Linux", "Docker", "AWS", "CI/CD"],
    source: "LinkedIn",
    postedDaysAgo: 2,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://zomato.com/careers/devops-intern",
    description: "Zomato is hiring DevOps Interns to help maintain cloud infrastructure."
  },
  {
    id: 17,
    title: "ML Engineer (3-5)",
    company: "Ola",
    location: "Bangalore",
    mode: "Remote",
    experience: "3-5",
    skills: ["Python", "TensorFlow", "MLOps", "SQL"],
    source: "LinkedIn",
    postedDaysAgo: 0,
    salaryRange: "18–28 LPA",
    applyUrl: "https://ola.com/careers/ml-engineer",
    description: "Ola is looking for ML Engineers to work on ride-demand prediction models."
  },
  {
    id: 18,
    title: "iOS Developer (1-3)",
    company: "Dream11",
    location: "Mumbai",
    mode: "Onsite",
    experience: "1-3",
    skills: ["Swift", "UIKit", "Core Data", "REST APIs"],
    source: "Naukri",
    postedDaysAgo: 4,
    salaryRange: "10–18 LPA",
    applyUrl: "https://dream11.com/careers/ios",
    description: "Dream11 is hiring iOS Developers to build fantasy sports experiences."
  },
  {
    id: 19,
    title: "Android Developer (0-1)",
    company: "Meesho",
    location: "Bangalore",
    mode: "Hybrid",
    experience: "0-1",
    skills: ["Kotlin", "Android SDK", "Jetpack Compose"],
    source: "LinkedIn",
    postedDaysAgo: 5,
    salaryRange: "6–10 LPA",
    applyUrl: "https://meesho.com/careers/android",
    description: "Meesho is hiring Android Developers to build its social commerce app."
  },
  {
    id: 20,
    title: "Cybersecurity Intern",
    company: "HCL Tech",
    location: "Noida",
    mode: "Onsite",
    experience: "Fresher",
    skills: ["Networking", "Linux", "SIEM", "Firewalls"],
    source: "Naukri",
    postedDaysAgo: 6,
    salaryRange: "₹15k–₹40k/month Internship",
    applyUrl: "https://hcltech.com/careers/cybersec-intern",
    description: "HCL Tech is hiring Cybersecurity Interns for its managed security services."
  },
];

export const locations = [...new Set(jobs.map((j) => j.location))].sort();
export const sources: Job["source"][] = ["LinkedIn", "Naukri", "Indeed"];
export const modes: Job["mode"][] = ["Remote", "Hybrid", "Onsite"];
export const experienceLevels: Job["experience"][] = ["Fresher", "0-1", "1-3", "3-5"];
