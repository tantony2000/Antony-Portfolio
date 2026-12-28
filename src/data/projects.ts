import { profile } from "./profile";

export const categories = [
  "Software Engineering",
  "Full-Stack Development",
  "Artificial Intelligence",
] as const;
export type CategoryName = (typeof categories)[number];
export type Stage = { label: string; detail: string; body: string };
export type Project = {
  slug: string;
  title: string;
  context: string;
  description: string;
  status: string;
  categories: CategoryName[];
  visual: "social" | "clinic" | "sleep" | "pipeline";
  stack: string[];
  source?: string;
  demo?: string;
  question: string;
  problem: string;
  approach: string;
  features: string[];
  flow: Stage[];
  challenge: string;
  solution: string;
  outcome: string;
};

export const projects: Project[] = [
  {
    slug: "postify",
    title: "Postify",
    context: "Social media application",
    description:
      "A social networking application built around a modular REST API. I designed the PostgreSQL relationships behind profiles, posts, follows, likes and comments.",
    status: "Backend built · React Native in progress",
    categories: ["Software Engineering", "Full-Stack Development"],
    visual: "social",
    stack: ["Node.js", "Express.js", "PostgreSQL", "Sequelize ORM", "React Native", "Postman"],
    source: profile.github + "/Postify",
    question: "What happens when someone likes a post?",
    problem:
      "On screen, it’s a single tap. Behind it, the application needs to know who is signed in, which post they’re responding to and how to keep the interaction connected to both. I built Postify to work through those relationships across a social application.",
    approach:
      "I separated account, content and social interactions into backend modules. The Express API handles requests and validation. Sequelize maps the relationships to PostgreSQL, keeping database details out of the mobile interface.",
    features: [
      "User authentication and profile management.",
      "Post creation and management, with likes and comments linked to posts.",
      "Follow and unfollow actions between accounts.",
      "Request validation, error handling and API testing with Postman.",
    ],
    flow: [
      {
        label: "Client",
        detail: "React Native",
        body: "The mobile client is in development. I use Postman to exercise requests independently of the interface.",
      },
      {
        label: "REST API",
        detail: "Node.js · Express",
        body: "Separate routes cover accounts, profiles, content and interactions. The API validates input and handles errors before a response goes back to the client.",
      },
      {
        label: "Data access",
        detail: "Sequelize ORM",
        body: "I modelled connections between users, posts and social actions so backend modules can work with related records.",
      },
      {
        label: "Storage",
        detail: "PostgreSQL",
        body: "Relational storage keeps persistent profiles, posts, follows, likes and comments connected to the appropriate accounts.",
      },
    ],
    challenge: "Testing a backend before the UI exists",
    solution:
      "A mobile client can hide the difference between a bad request and an error in the data layer. I tested endpoints directly in Postman while building the backend, so I could inspect requests, responses and validation failures in isolation.",
    outcome:
      "The backend supports the core social interactions. My next step is connecting those flows to the React Native interface.",
  },
  {
    slug: "patient-no-show",
    title: "Responsible AI for Patient No-Show Prediction",
    context: "MSc thesis · TU Dublin",
    description:
      "I tested whether a model could help prioritise appointment reminders, then checked how its predictions changed over time and across patient groups.",
    status: "Research complete · No clinical deployment",
    categories: ["Artificial Intelligence"],
    visual: "clinic",
    stack: [
      "Python",
      "Scikit-learn",
      "Random Forest",
      "Logistic Regression",
      "XGBoost",
      "LightGBM",
      "SHAP",
      "Fairlearn",
    ],
    question: "Who would receive a reminder?",
    problem:
      "If a clinic can send reminders for only one in five appointments, how should it choose whom to contact? I used 49,593 appointments from a Brazilian rehabilitation clinic between 2016 and 2022 to study that decision. The dataset counts appointments and can include repeat visits by the same person.",
    approach:
      "I used a stratified 70/30 split and fitted preprocessing on the training data alone. I compared four classifiers across five balancing strategies, then studied how well their probabilities matched observed outcomes. For the main fairness audit, I used a class-weighted Random Forest and compared it with Logistic Regression.",
    features: [
      "Compared class weighting, SMOTE and two undersampling methods against an unbalanced baseline.",
      "Evaluated discrimination, recall, precision and probability calibration.",
      "Used SHAP and permutation importance to investigate predictions, including the influence of appointment year.",
      "Audited recall and error rates across gender, age band, disability, companion need and city, keeping missing categories visible.",
      "Tested reweighing and group-specific thresholds with Fairlearn, alongside a review of human oversight and deployment risks.",
    ],
    flow: [
      {
        label: "Appointments",
        detail: "2016–2022",
        body: "I checked missing values, the minority no-show class and changes over time. I excluded diagnosis codes and the reason recorded after a missed appointment.",
      },
      {
        label: "Preparation",
        detail: "Train-only fitting",
        body: "I derived appointment hour and waiting time, imputed numeric fields and one-hot encoded categories. Unknown categories remained available for auditing.",
      },
      {
        label: "Models",
        detail: "Four classifiers",
        body: "I compared Logistic Regression, Random Forest, XGBoost and LightGBM on the same split, with consistent evaluation and calibration checks.",
      },
      {
        label: "Audit",
        detail: "SHAP · Fairlearn",
        body: "I inspected feature contributions, compared group outcomes for a simulated top-20% outreach policy and tested how mitigation affected overall recall.",
      },
    ],
    challenge: "Why the year of an appointment mattered",
    solution:
      "Appointment year was an influential feature. To see whether the model could generalise to a later period, I trained on 2016–2020 and tested on 2021–2022. The weaker result exposed a risk that the random split concealed.",
    outcome:
      "I treated the model as a research prototype. Using it to support reminders would require validation on recent local data, feedback from staff and patients, and human review. The study did not evaluate a live clinical system.",
  },
  {
    slug: "sleep-health",
    title: "Sleep Health and Disorder Prediction",
    context: "Interpretable machine learning · TU Dublin",
    description:
      "I used lifestyle data to classify sleep disorders and estimate sleep quality, then compared how SHAP and LIME explained individual predictions.",
    status: "Academic project complete",
    categories: ["Artificial Intelligence"],
    visual: "sleep",
    stack: ["Python", "Scikit-learn", "Random Forest", "XGBoost", "SHAP", "LIME"],
    question: "Can a model explain why it predicts poor sleep?",
    problem:
      "A sleep disorder category and a sleep quality score answer different questions. I wanted to see how lifestyle and health indicators contributed to each prediction, and whether individual explanations reflected patterns across the dataset.",
    approach:
      "I explored the Sleep Health and Lifestyle dataset, prepared numeric and categorical features and separated classification from regression. I compared models for each task before using explanations to look at the patterns they learned.",
    features: [
      "Exploratory analysis of sleep duration, stress, physical activity and health indicators.",
      "Separated blood pressure into systolic and diastolic measurements and encoded categorical fields.",
      "Compared classifiers including Random Forest and XGBoost, alongside a regression task for sleep quality.",
      "Examined global patterns with SHAP and individual predictions with SHAP and LIME.",
    ],
    flow: [
      {
        label: "Inputs",
        detail: "Health & lifestyle",
        body: "I explored sleep duration, physical activity, stress and other health indicators to understand the values available for modelling.",
      },
      {
        label: "Preparation",
        detail: "Feature engineering",
        body: "I removed the record identifier, split blood pressure into two numeric features and encoded categorical variables.",
      },
      {
        label: "Prediction",
        detail: "Class & score",
        body: "One task classified the recorded disorder category. The second estimated a numerical sleep quality score, which called for a separate regression model.",
      },
      {
        label: "Explanation",
        detail: "SHAP · LIME",
        body: "SHAP summarised feature contributions across records. LIME provided a second local view of how the model arrived at an individual prediction.",
      },
    ],
    challenge: "Explaining a single prediction in context",
    solution:
      "An important feature across the dataset may have little impact on a particular record. I compared global SHAP patterns with local explanations to see when duration, stress or physical activity influenced an individual prediction.",
    outcome:
      "Longer sleep duration and higher activity tended to support higher predicted quality, while stress often pushed predictions lower. These are associations learned from this dataset. They do not establish cause or provide a diagnosis.",
  },
];

export const projectPath = (slug: string) => "/projects/" + slug + "/";
