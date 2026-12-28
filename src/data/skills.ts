import {
  Braces,
  CodeXml,
  BrainCircuit,
  Database,
  Network,
  PanelsTopLeft,
  Scale,
  Server,
  Wrench,
  Trees,
  ChartSpline,
  ShieldCheck,
  KeyRound,
  Workflow,
  Lightbulb,
  Fingerprint,
  Table,
  SlidersHorizontal,
  FileChartColumn,
  Blend,
  Scale3d,
  ChartNoAxesCombined,
  type LucideIcon,
} from "lucide-react";
import {
  siJavascript,
  siTypescript,
  siPython,
  siNodedotjs,
  siNestjs,
  siExpress,
  siSequelize,
  siReact,
  siNextdotjs,
  siHtml5,
  siCss,
  siPostgresql,
  siScikitlearn,
  siPytorch,
  siTensorflow,
  siPandas,
  siNumpy,
  siGit,
  siGithub,
  siPostman,
  siJupyter,
  type SimpleIcon,
} from "simple-icons";

type Skill = [name: string, icon: SimpleIcon | LucideIcon, color?: string];
export type Category = {
  title: string;
  icon: LucideIcon;
  skills: Skill[];
  example: string;
};

export const skills: Category[] = [
  {
    title: "Languages",
    icon: Braces,
    skills: [
      ["JavaScript", siJavascript],
      ["TypeScript", siTypescript, "#579fff"],
      ["Python", siPython, "#78b3ef"],
      ["SQL", Database],
    ],
    example:
      "I use TypeScript across web applications, SQL to work with relational data and Python for modelling and evaluation.",
  },
  {
    title: "Frontend",
    icon: PanelsTopLeft,
    skills: [
      ["React.js", siReact],
      ["Next.js", siNextdotjs, "#fafafa"],
      ["React Native", siReact],
      ["HTML", siHtml5, "#fa8458"],
      ["CSS", siCss, "#b59aff"],
    ],
    example:
      "At Techtaliya I built reusable components and worked on form validation in React. I’m now building Postify’s mobile interface in React Native.",
  },
  {
    title: "Databases",
    icon: Database,
    skills: [
      ["PostgreSQL", siPostgresql, "#74afe5"],
      ["Relational database design", Table],
    ],
    example:
      "I designed PostgreSQL schemas at Metric Tree Labs. In Postify, the relationships between accounts, posts and reactions shape the data model.",
  },
  {
    title: "Backend development",
    icon: Server,
    skills: [
      ["Node.js", siNodedotjs, "#84cd72"],
      ["NestJS", siNestjs, "#f75c79"],
      ["Express.js", siExpress, "#fff"],
      ["RESTful APIs", Network],
      ["Sequelize ORM", siSequelize, "#65b9ff"],
      ["Authentication & authorisation", KeyRound],
    ],
    example:
      "I built and tested APIs for web and mobile applications, including JWT authentication, OTP verification and session management.",
  },
  {
    title: "Development tools",
    icon: Wrench,
    skills: [
      ["Git", siGit, "#ff795e"],
      ["GitHub", siGithub, "#eee"],
      ["Postman", siPostman],
      ["Jupyter Notebook", siJupyter],
      ["VS Code", CodeXml],
    ],
    example:
      "I use Git and GitHub for code review, Postman to exercise API behaviour and notebooks to compare model runs.",
  },
  {
    title: "AI & machine learning",
    icon: BrainCircuit,
    skills: [
      ["Scikit-learn", siScikitlearn],
      ["PyTorch", siPytorch, "#ff755d"],
      ["TensorFlow", siTensorflow],
      ["Pandas", siPandas, "#b29bff"],
      ["NumPy", siNumpy, "#81baff"],
      ["Random Forest", Trees],
      ["Logistic Regression", ChartSpline],
      ["XGBoost", Workflow],
      ["LightGBM", ChartNoAxesCombined],
    ],
    example:
      "My thesis compared four classifiers using the same split and preprocessing. I also tested how class imbalance and changing appointment patterns affected results.",
  },
  {
    title: "Responsible & explainable AI",
    icon: Scale,
    skills: [
      ["SHAP", FileChartColumn],
      ["LIME", Lightbulb],
      ["Fairlearn", Scale3d],
      ["Algorithmic fairness", ShieldCheck],
      ["Model interpretability", Fingerprint],
      ["Bias detection & mitigation", Blend],
      ["Model evaluation & calibration", SlidersHorizontal],
    ],
    example:
      "I used SHAP and LIME to explain sleep predictions. My thesis used Fairlearn to compare group outcomes before and after mitigation.",
  },
];
