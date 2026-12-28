export const profile = {
  name: "Antony Cyriac Thekkedath",
  title: "Software Engineer | AI Engineer",
  location: "Co. Wicklow, Ireland",
  email: "antonycyriact@gmail.com",
  github: "https://github.com/antony462000",
  linkedin: "https://www.linkedin.com/in/tony018/",
  resume: "/resume/Antony-Cyriac-Thekkedath.pdf",
  phone:"+353 894820016",
  intro:
    "I’m a Software Engineer and Human-Centred AI graduate passionate about building scalable applications, intelligent systems and responsible AI solutions that solve meaningful real-world challenges.",
};

export const sections = [
  "Home",
  "About",
  "Experience",
  "Skills",
  "Projects",
  "Education",
  "Contact",
] as const;

export const jobs = [
  {
    company: "Techtaliya Informatics Pvt. Ltd.",
    title: "Associate Software Engineer",
    location: "Kochi, India",
    dates: "Dec 2024 – Jul 2025",
    focus:
      "I worked on production web applications across the stack, from reusable React and Next.js components to NestJS services.",
    work: [
      "Built and integrated REST APIs so the frontend could reuse backend functionality across features.",
      "Added Formik validation and Google reCAPTCHA v3 to help prevent invalid and automated submissions.",
      "Traced frontend defects and API integration issues, working with a cross-functional Agile team to turn business requirements into features.",
    ],
    stack: ["TypeScript", "React", "Next.js", "NestJS", "Formik"],
  },
  {
    company: "Metric Tree Labs",
    title: "Software Engineer Intern",
    location: "Kochi, India",
    dates: "Jul 2024 – Dec 2024",
    focus:
      "I built modular Node.js and Express services for web and mobile applications, with PostgreSQL schemas and Sequelize data access.",
    work: [
      "Developed REST APIs and implemented authentication and authorisation using JWTs, one-time passwords and session management.",
      "Integrated Razorpay for payments and Twilio for identity verification.",
      "Tested API behaviour in Postman and contributed to code reviews and debugging through Git and GitHub.",
    ],
    stack: ["Node.js", "Express.js", "PostgreSQL", "Sequelize", "Postman"],
  },
];

export const education = [
  {
    degree: "MSc in Computing",
    specialisation: "Human-Centred Artificial Intelligence",
    college: "Technological University Dublin",
    location: "Dublin, Ireland",
    dates: "Sep 2025 – Oct 2026",
    focus: [
      "AI & Machine Learning",
      "Deep Learning",
      "Explainable AI",
      "Responsible AI",
      "AI Ethics & Society",
      "Human-Centred AI",
      "Research & Applied Machine Learning",
    ],
  },
  {
    degree: "Master of Computer Applications",
    college: "St. Joseph’s College of Engineering and Technology",
    location: "Palai, India",
    dates: "Oct 2022 – May 2024",
  },
  {
    degree: "BSc in Chemistry",
    college: "St. Thomas College",
    location: "Pala, India",
    dates: "Jun 2019 – Apr 2022",
  },
];
