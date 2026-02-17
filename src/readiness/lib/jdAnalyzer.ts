import type {
  ExtractedSkills,
  RoundMapping,
  ChecklistItem,
  PlanDay,
  SkillConfidenceMap,
  AnalysisEntry,
} from "./history";
import { getAllSkills, computeFinalScore } from "./history";

// ──────────────────────────────────────────────
// Keyword-based skill extraction from JD text
// ──────────────────────────────────────────────

const SKILL_PATTERNS: Record<keyof ExtractedSkills, RegExp[]> = {
  coreCS: [
    /data\s*structure/i, /algorithm/i, /dsa/i, /system\s*design/i,
    /oop/i, /object[\s-]*oriented/i, /operating\s*system/i, /dbms/i,
    /computer\s*network/i, /compiler/i, /automata/i, /discrete\s*math/i,
  ],
  languages: [
    /\bjava\b/i, /\bpython\b/i, /\bc\+\+/i, /\bc#/i, /\bgolang\b/i, /\bgo\b/i,
    /\bruby\b/i, /\brust\b/i, /\bkotlin\b/i, /\bswift\b/i, /\bscala\b/i,
    /\btypescript\b/i, /\bjavascript\b/i, /\bphp\b/i, /\br\b(?=\s|,|\.)/i,
  ],
  web: [
    /\breact\b/i, /\bangular\b/i, /\bvue\b/i, /\bnext\.?js\b/i,
    /\bnode\.?js\b/i, /\bexpress\b/i, /\bdjango\b/i, /\bflask\b/i,
    /\bspring\s*boot\b/i, /\brest\s*api/i, /\bgraphql\b/i,
    /\bhtml\b/i, /\bcss\b/i, /\btailwind\b/i, /\bbootstrap\b/i,
    /front[\s-]*end/i, /back[\s-]*end/i, /full[\s-]*stack/i,
  ],
  data: [
    /\bsql\b/i, /\bmysql\b/i, /\bpostgres/i, /\bmongodb\b/i,
    /\bredis\b/i, /\belasticsearch\b/i, /\bkafka\b/i,
    /machine\s*learning/i, /deep\s*learning/i, /\bai\b/i,
    /data\s*science/i, /\bpandas\b/i, /\bnumpy\b/i, /\btensorflow\b/i,
    /\bpytorch\b/i, /big\s*data/i, /\bhadoop\b/i, /\bspark\b/i,
  ],
  cloud: [
    /\baws\b/i, /\bazure\b/i, /\bgcp\b/i, /\bdocker\b/i,
    /\bkubernetes\b/i, /\bk8s\b/i, /\bci[\s/]*cd\b/i,
    /\bdevops\b/i, /\bterraform\b/i, /\bansible\b/i,
    /\bjenkins\b/i, /cloud/i, /microservice/i,
  ],
  testing: [
    /\bjunit\b/i, /\bjest\b/i, /\bselenium\b/i, /\bcypress\b/i,
    /unit\s*test/i, /integration\s*test/i, /test[\s-]*driven/i,
    /\btdd\b/i, /\bbdd\b/i, /\bqa\b/i, /automation\s*test/i,
  ],
  other: [],
};

export function extractSkillsFromJD(jdText: string): ExtractedSkills {
  const result: ExtractedSkills = {
    coreCS: [],
    languages: [],
    web: [],
    data: [],
    cloud: [],
    testing: [],
    other: [],
  };

  const seen = new Set<string>();

  for (const [category, patterns] of Object.entries(SKILL_PATTERNS) as [keyof ExtractedSkills, RegExp[]][]) {
    if (category === "other") continue;
    for (const pattern of patterns) {
      const match = jdText.match(pattern);
      if (match) {
        const skill = normalizeSkill(match[0]);
        if (!seen.has(skill.toLowerCase())) {
          seen.add(skill.toLowerCase());
          result[category].push(skill);
        }
      }
    }
  }

  return result;
}

function normalizeSkill(raw: string): string {
  const map: Record<string, string> = {
    "data structure": "Data Structures",
    "data structures": "Data Structures",
    algorithm: "Algorithms",
    algorithms: "Algorithms",
    dsa: "DSA",
    "system design": "System Design",
    oop: "OOP Concepts",
    "object oriented": "OOP Concepts",
    "object-oriented": "OOP Concepts",
    "operating system": "Operating Systems",
    dbms: "DBMS",
    "computer network": "Computer Networks",
    java: "Java",
    python: "Python",
    "c++": "C++",
    "c#": "C#",
    golang: "Go",
    go: "Go",
    ruby: "Ruby",
    rust: "Rust",
    kotlin: "Kotlin",
    swift: "Swift",
    scala: "Scala",
    typescript: "TypeScript",
    javascript: "JavaScript",
    php: "PHP",
    react: "React",
    angular: "Angular",
    vue: "Vue.js",
    "next.js": "Next.js",
    nextjs: "Next.js",
    "node.js": "Node.js",
    nodejs: "Node.js",
    express: "Express.js",
    django: "Django",
    flask: "Flask",
    "spring boot": "Spring Boot",
    "rest api": "REST APIs",
    graphql: "GraphQL",
    html: "HTML",
    css: "CSS",
    tailwind: "Tailwind CSS",
    bootstrap: "Bootstrap",
    "front end": "Frontend Development",
    "front-end": "Frontend Development",
    "back end": "Backend Development",
    "back-end": "Backend Development",
    "full stack": "Full-Stack Development",
    "full-stack": "Full-Stack Development",
    sql: "SQL",
    mysql: "MySQL",
    postgres: "PostgreSQL",
    postgresql: "PostgreSQL",
    mongodb: "MongoDB",
    redis: "Redis",
    elasticsearch: "Elasticsearch",
    kafka: "Apache Kafka",
    "machine learning": "Machine Learning",
    "deep learning": "Deep Learning",
    ai: "AI/ML",
    "data science": "Data Science",
    pandas: "Pandas",
    numpy: "NumPy",
    tensorflow: "TensorFlow",
    pytorch: "PyTorch",
    "big data": "Big Data",
    hadoop: "Hadoop",
    spark: "Apache Spark",
    aws: "AWS",
    azure: "Azure",
    gcp: "GCP",
    docker: "Docker",
    kubernetes: "Kubernetes",
    k8s: "Kubernetes",
    "ci/cd": "CI/CD",
    "ci cd": "CI/CD",
    devops: "DevOps",
    terraform: "Terraform",
    ansible: "Ansible",
    jenkins: "Jenkins",
    cloud: "Cloud Computing",
    microservice: "Microservices",
    microservices: "Microservices",
    junit: "JUnit",
    jest: "Jest",
    selenium: "Selenium",
    cypress: "Cypress",
    "unit test": "Unit Testing",
    "unit testing": "Unit Testing",
    "integration test": "Integration Testing",
    "integration testing": "Integration Testing",
    "test driven": "TDD",
    "test-driven": "TDD",
    tdd: "TDD",
    bdd: "BDD",
    qa: "QA",
    "automation test": "Automation Testing",
    "automation testing": "Automation Testing",
  };
  const lower = raw.toLowerCase().trim();
  return map[lower] || raw.trim();
}

// ──────────────────────────────────────────────
// Default fallback when no skills detected
// ──────────────────────────────────────────────

export function applyDefaultSkillsIfEmpty(skills: ExtractedSkills): ExtractedSkills {
  const total = getAllSkills(skills).length;
  if (total === 0) {
    return {
      ...skills,
      other: ["Communication", "Problem Solving", "Basic Coding", "Projects"],
    };
  }
  return skills;
}

// ──────────────────────────────────────────────
// Round mapping generation
// ──────────────────────────────────────────────

export function generateRoundMapping(skills: ExtractedSkills, company: string): RoundMapping[] {
  const hasDSA = skills.coreCS.some(s => ["Data Structures", "Algorithms", "DSA"].includes(s));
  const hasSystemDesign = skills.coreCS.some(s => s === "System Design");
  const hasWeb = skills.web.length > 0;
  const hasData = skills.data.length > 0;

  const rounds: RoundMapping[] = [
    {
      roundTitle: "Online Assessment",
      focusAreas: [
        hasDSA ? "DSA & Problem Solving" : "Aptitude & Logic",
        "MCQs on core concepts",
      ],
      whyItMatters: "Filters candidates at scale. Tests logical and coding ability under time constraints.",
    },
    {
      roundTitle: "Technical Round 1",
      focusAreas: [
        hasDSA ? "Data Structures & Algorithms" : "Core CS Fundamentals",
        hasWeb ? "Web Development Concepts" : "Programming Basics",
      ],
      whyItMatters: "Tests foundational knowledge. Interviewers assess algorithmic thinking and code clarity.",
    },
  ];

  if (hasSystemDesign || hasData) {
    rounds.push({
      roundTitle: "Technical Round 2",
      focusAreas: [
        hasSystemDesign ? "System Design & Architecture" : "Data & Backend Design",
        "Scalability trade-offs",
      ],
      whyItMatters: "Evaluates ability to design scalable systems and make informed technical decisions.",
    });
  }

  rounds.push({
    roundTitle: "Project & Domain Round",
    focusAreas: ["Project deep-dive", "Domain knowledge", "Past experience"],
    whyItMatters: "Validates real-world experience. Shows you can apply theory to actual projects.",
  });

  rounds.push({
    roundTitle: "HR / Behavioral Round",
    focusAreas: ["Communication", "Culture fit", "Career goals"],
    whyItMatters: "Assesses team compatibility and alignment with company values.",
  });

  return rounds;
}

// ──────────────────────────────────────────────
// Checklist generation
// ──────────────────────────────────────────────

export function generateChecklist(roundMapping: RoundMapping[]): ChecklistItem[] {
  return roundMapping.map((round) => ({
    roundTitle: round.roundTitle,
    items: round.focusAreas.map((area) => `☐ Prepare: ${area}`),
  }));
}

// ──────────────────────────────────────────────
// 7-day plan generation
// ──────────────────────────────────────────────

export function generate7DayPlan(skills: ExtractedSkills): PlanDay[] {
  const allSkills = getAllSkills(skills);
  const isDefault = allSkills.length <= 4 && skills.other.includes("Communication");

  if (isDefault) {
    return [
      { day: 1, focus: "Communication Skills", tasks: ["Practice self-introduction", "Prepare STAR method answers", "Record mock responses"] },
      { day: 2, focus: "Problem Solving Basics", tasks: ["Solve 5 easy logic puzzles", "Practice mental math", "Review basic patterns"] },
      { day: 3, focus: "Basic Coding", tasks: ["Write 5 simple programs", "Review loops, arrays, strings", "Practice on an online judge"] },
      { day: 4, focus: "Projects Preparation", tasks: ["Document your top 2 projects", "Prepare to explain architecture", "Note challenges & solutions"] },
      { day: 5, focus: "Aptitude & Reasoning", tasks: ["Practice quantitative aptitude", "Review logical reasoning problems", "Take a timed mock test"] },
      { day: 6, focus: "Interview Simulation", tasks: ["Do a mock interview", "Get feedback from a friend", "Review weak areas"] },
      { day: 7, focus: "Review & Confidence", tasks: ["Revisit all weak areas", "Polish resume", "Prepare questions for interviewer"] },
    ];
  }

  const plan: PlanDay[] = [];
  const categories: (keyof ExtractedSkills)[] = ["coreCS", "languages", "web", "data", "cloud", "testing", "other"];
  const categoryLabels: Record<string, string> = {
    coreCS: "Core CS Fundamentals",
    languages: "Programming Languages",
    web: "Web Technologies",
    data: "Data & ML",
    cloud: "Cloud & DevOps",
    testing: "Testing",
    other: "Soft Skills & Other",
  };

  let dayNum = 1;
  for (const cat of categories) {
    if (skills[cat].length > 0 && dayNum <= 6) {
      plan.push({
        day: dayNum,
        focus: categoryLabels[cat],
        tasks: skills[cat].slice(0, 3).map((s) => `Review & practice: ${s}`),
      });
      dayNum++;
    }
  }

  while (plan.length < 6) {
    plan.push({
      day: plan.length + 1,
      focus: "General Review",
      tasks: ["Revise previous topics", "Solve mixed problems", "Self-assessment"],
    });
  }

  plan.push({
    day: 7,
    focus: "Mock Interview & Final Review",
    tasks: ["Full mock interview", "Review all weak areas", "Prepare questions for interviewer"],
  });

  return plan;
}

// ──────────────────────────────────────────────
// Question generation
// ──────────────────────────────────────────────

export function generateQuestions(skills: ExtractedSkills): string[] {
  const allSkills = getAllSkills(skills);
  const isDefault = allSkills.length <= 4 && skills.other.includes("Communication");

  if (isDefault) {
    return [
      "Tell me about yourself.",
      "What is your greatest strength?",
      "Describe a challenging project you worked on.",
      "How do you handle tight deadlines?",
      "What programming languages are you comfortable with?",
      "Explain a basic sorting algorithm.",
      "What is the difference between a stack and a queue?",
      "How do you approach debugging a problem?",
      "Where do you see yourself in 5 years?",
      "Do you have any questions for us?",
    ];
  }

  const questions: string[] = [];
  const skillList = allSkills.slice(0, 5);

  for (const skill of skillList) {
    questions.push(`Explain the fundamentals of ${skill} with an example.`);
  }

  questions.push("Describe a challenging project you worked on and your role in it.");
  questions.push("How would you design a scalable system for a given problem?");
  questions.push("What is your approach to learning a new technology?");
  questions.push("How do you handle conflict in a team?");
  questions.push("Walk me through your approach to debugging a complex issue.");

  return questions.slice(0, 10);
}

// ──────────────────────────────────────────────
// Base score computation (called ONLY on analyze)
// ──────────────────────────────────────────────

export function computeBaseScore(skills: ExtractedSkills): number {
  const allSkills = getAllSkills(skills);
  if (allSkills.length === 0) return 30;
  const skillScore = Math.min(allSkills.length * 4, 40);
  const categories = [skills.coreCS, skills.languages, skills.web, skills.data, skills.cloud, skills.testing, skills.other];
  const filledCategories = categories.filter((c) => c.length > 0).length;
  const diversityBonus = filledCategories * 3;
  return Math.min(30 + skillScore + diversityBonus, 70);
}

// ──────────────────────────────────────────────
// Full entry creation
// ──────────────────────────────────────────────

export function createAnalysisEntry(
  jdText: string,
  company: string,
  role: string
): AnalysisEntry {
  const rawSkills = extractSkillsFromJD(jdText);
  const extractedSkills = applyDefaultSkillsIfEmpty(rawSkills);
  const allSkills = getAllSkills(extractedSkills);

  const skillConfidenceMap: SkillConfidenceMap = {};
  allSkills.forEach((s) => (skillConfidenceMap[s] = "practice"));

  const baseScore = computeBaseScore(extractedSkills);
  const finalScore = computeFinalScore(baseScore, allSkills, skillConfidenceMap);

  const roundMapping = generateRoundMapping(extractedSkills, company);
  const checklist = generateChecklist(roundMapping);
  const plan7Days = generate7DayPlan(extractedSkills);
  const questions = generateQuestions(extractedSkills);

  const now = new Date().toISOString();

  return {
    id: crypto.randomUUID(),
    createdAt: now,
    company: company.trim(),
    role: role.trim(),
    jdText,
    extractedSkills,
    roundMapping,
    checklist,
    plan7Days,
    questions,
    baseScore,
    skillConfidenceMap,
    finalScore,
    updatedAt: now,
  };
}
