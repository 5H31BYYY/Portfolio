import type { ReactNode } from "react"

export type Theme = "light" | "dark"
export type ProjectType = "Analytics" | "Machine Learning" | "Software Development"
export type ProjectFilter = "All" | "Analytics" | "Machine Learning"
export type CollaborationFilter = "All" | "Analytics" | "Software Development"

export type Contributor = {
  name: string
  role: string
}

export type Project = {
  id: string
  cardNumber?: string
  eyebrow?: string
  title: string
  type: ProjectType
  description: string
  cardDescription?: string
  goal: string
  outcome: ReactNode
  caseStudy?: {
    challenge: string
    approach: string
    responsibleUse: string
  }
  roleSection?: {
    label: string
    text: string
  }
  contributors?: Contributor[]
  imageNote?: string
  cardImageNote?: string
  highlights: string[]
  tags: string[]
  cardTags?: string[]
  metric: string
  metricLabel: string
  cardMetric?: string
  cardMetricLabel?: string
  color: string
  image: string
  imageAlt: string
  url?: string
  linkLabel?: string
  askHref?: string
}

export type ExperienceItem = {
  period: string
  role: string
  company: string
  note: string
  logo?: string
}

export type Certification = {
  id: string
  title: string
  issuer: string
  date: string
  summary: string
  tags: string[]
  image: string
  imageAlt: string
  url: string
}

export type TechGroup = {
  number: string
  title: string
  items: [name: string, icon: string][]
}

export const CONTACT_EMAIL = "sovannvatanakphaut168@gmail.com"
export const WHATSAPP_NUMBER = "85585656426"
export const CV_URL =
  "https://drive.google.com/uc?export=download&id=15rIf5RXwYtdLdT_3-efD-hItBKYxK_2Y"

export const NAV_ITEMS = [
  { id: "about", href: "#about", label: "About" },
  { id: "work", href: "#work", label: "Work" },
  { id: "experience", href: "#experience", label: "Journey" },
] as const

export const PROJECT_FILTERS: readonly ProjectFilter[] = [
  "All",
  "Analytics",
  "Machine Learning",
]

export const COLLABORATION_FILTERS: readonly CollaborationFilter[] = [
  "All",
  "Analytics",
  "Software Development",
]

export const MARQUEE_SKILLS = [
  "Python",
  "R & Shiny",
  "SQL",
  "Scikit-learn",
  "Streamlit",
  "Power BI",
  "Machine Learning",
  "Data Analytics",
] as const

export const projects: Project[] = [
  {
    id: "01",
    title: "Power BI Dashboard",
    type: "Analytics",
    description:
      "An interactive Power BI dashboard for exploring sales performance by category and over time, using slicers, comparison charts, and trends.",
    goal: "Explore sales performance across categories and over time.",
    outcome:
      "One filterable view for comparing category performance and tracking sales trends over time.",
    highlights: [
      "Use interactive slicers to focus the dashboard on specific segments.",
      "Compare category performance in the donut and breakdown charts.",
      "Follow time-series charts to track how performance changes over time.",
    ],
    tags: ["Power BI", "Analytics", "Data Viz"],
    metric: "BI",
    metricLabel: "interactive dashboard",
    color: "#c9ff45",
    image: "/projects/power_bi.webp",
    imageAlt: "Power BI sales analytics dashboard screenshot",
    url: "https://aupp-my.sharepoint.com/:u:/g/personal/2026525phaut_aupp_edu_kh/IQCc6Zf72R0DQZ0Jf-dm42HFAR6RbaKNsKcT1sWhmot_zHo?e=ErrQKH",
  },
  {
    id: "02",
    title: "Excel Dashboard",
    type: "Analytics",
    description:
      "An Excel sales dashboard that brings KPI cards, monthly trends, category breakdowns, sales-representative performance, and a geographic profit map together.",
    goal: "Review sales performance by month, category, sales representative, and location.",
    outcome:
      "A filterable overview of sales and profit by month, category, sales representative, and location.",
    highlights: [
      "Start with dynamic KPI cards for an instant overview of sales performance.",
      "Filter by month, category, or sales representative with linked slicers.",
      "Use the geographic profit map to see how profitability varies by region.",
    ],
    tags: ["Excel", "PivotTables", "PivotCharts"],
    metric: "360°",
    metricLabel: "sales overview",
    color: "#b9b7ff",
    image: "/projects/excel.webp",
    imageAlt: "Interactive Excel sales dashboard screenshot",
    url: "https://1drv.ms/x/c/b4c5c8eac58ee9c9/IQCD07OjcifQSo0IxCdtBxAoAdWqmWqcKXs5dpaW0y_bS9M?e=fLxHgA",
  },
  {
    id: "03",
    title: "Diabetes Risk Predictor",
    type: "Machine Learning",
    description:
      "An R Shiny app that estimates diabetes risk from patient health metrics with a random forest model and a tuned decision threshold.",
    goal: "Estimate diabetes risk from patient health metrics in an interactive web app.",
    outcome:
      "An interactive risk estimate that responds to entered health metrics and applies a tuned decision threshold.",
    highlights: [
      "Enter patient health metrics to generate an estimated diabetes risk score.",
      "Built on a random forest model with a tuned clinical decision threshold.",
      "Explore EDA-driven feature analysis to see how health metrics relate to risk.",
    ],
    tags: ["R", "Shiny", "Random Forest"],
    metric: "ML",
    metricLabel: "tuned risk model",
    color: "#ff8f70",
    image: "/projects/r.webp",
    imageAlt: "Concept illustration of an interactive diabetes risk predictor",
    imageNote:
      "Concept illustration. The 75% value shown is not a measured model result.",
    cardImageNote:
      "Illustrative image — shown percentage is not model output.",
    caseStudy: {
      challenge:
        "Make a risk estimate from health metrics accessible through a simple interactive experience.",
      approach:
        "Built an R Shiny interface around a random forest model. Users enter health metrics, and a tuned decision threshold is used to classify the model output.",
      responsibleUse:
        "This is an educational portfolio project, not a diagnostic tool or a substitute for professional medical advice.",
    },
    url: "https://psvatanak.shinyapps.io/Diabetes_Risk_Predictor/",
  },
  {
    id: "04",
    title: "Zomato Delivery Time Predictor",
    type: "Machine Learning",
    description:
      "A Streamlit app that estimates food delivery time from route distance, traffic, weather, courier, and order details.",
    goal: "Estimate how long a food order may take to arrive based on delivery conditions.",
    outcome:
      "Side-by-side delivery-time estimates make it possible to compare how different order and traffic conditions affect an ETA.",
    highlights: [
      "Set route distance, traffic, weather, courier, and order details for an instant ETA.",
      "Inspect how individual delivery factors shift the predicted delivery time.",
      "Compare two order scenarios side-by-side and review the model's evaluation.",
    ],
    tags: ["Python", "Scikit-learn", "Streamlit"],
    metric: "ETA",
    metricLabel: "delivery predictor",
    color: "#7de2d1",
    image: "/projects/zomato_app.webp",
    imageAlt: "Zomato Delivery Time Predictor Streamlit app screenshot",
    url: "https://delitimeprediction.streamlit.app/",
  },
]

export const collaborations: Project[] = [
  {
    id: "C1",
    cardNumber: "01",
    eyebrow: "Data Analysis I · Team project",
    title: "What Drives Life Expectancy?",
    type: "Analytics",
    cardDescription:
      "A team project using WHO life-expectancy data to explore health indicators and predict outcomes for unseen countries.",
    description:
      "A team analysis of WHO country-level life-expectancy data from 2000–2015. We explored health and socioeconomic indicators, then trained regression models to predict life expectancy for countries held out from training.",
    goal: "Identify important country-level predictors and evaluate how well regression models predict life expectancy for unseen countries.",
    outcome: (
      <>
        Gradient Boosting achieved the lowest test RMSE at 2.59 years (MAE
        1.95, <span className="inline-math">R<sup>2</sup></span> 0.928), compared
        with 9.95 years for the mean baseline. Random Forest was close at 2.65
        years RMSE.
      </>
    ),
    roleSection: {
      label: "MY CONTRIBUTION",
      text: "Data preprocessing, exploratory data analysis (EDA), model development, and results evaluation.",
    },
    contributors: [
      {
        name: "PHAUT Sovannvatanak",
        role: "Data preprocessing, EDA, model development, results and evaluation",
      },
      {
        name: "KHOV Seangngy",
        role: "Collaborator & supporting deliverables",
      },
    ],
    caseStudy: {
      challenge:
        "The WHO dataset contains repeated yearly observations for each country, missing values, implausible entries, and strongly skewed predictors. A random row split could place the same country in training and testing and overstate generalization.",
      approach:
        "Cleaned and imputed the data, explored relationships, log-transformed skewed features, and compared Linear Regression, tuned Ridge (α = 10), a 300-tree Random Forest, and Gradient Boosting. An 80/20 country-grouped split and 5-fold GroupKFold kept countries separate during validation.",
      responsibleUse:
        "The results come from one held-out split of 37 countries, and the tree models were not hyperparameter-tuned. The data is observational, so predictor importance and associations should not be read as causal effects.",
    },
    highlights: [
      "Preprocessed 2,938 country-year records: removed 10 rows with missing targets, handled implausible values, and imputed predictors using country then development-status medians.",
      "Used EDA and correlation analysis to study health and socioeconomic indicators; log-transformed nine skewed predictors and removed two near-duplicate features.",
      "Compared a mean baseline with Linear Regression, Ridge Regression, Random Forest, and Gradient Boosting using an 80/20 split grouped by country and 5-fold grouped cross-validation.",
      "Compared RMSE, MAE, and R²; interpreted Ridge coefficients and Random Forest permutation importance.",
    ],
    tags: [
      "Supervised Regression",
      "Random Forest",
      "Gradient Boosting",
      "GroupKFold",
    ],
    cardTags: ["Supervised Regression", "Random Forest", "Gradient Boosting"],
    metric: "4",
    metricLabel: "regression models",
    cardMetric: "0.928",
    cardMetricLabel: "test R² score",
    color: "#b9b7ff",
    image: "/projects/data_i.webp",
    imageAlt: "What Drives Life Expectancy WHO regression analysis preview",
    url: "https://github.com/5H31BYYY/Data_Analysis_I_Final",
    linkLabel: "Open repository",
  },
  {
    id: "C2",
    cardNumber: "02",
    eyebrow: "Computer Science A · Team project",
    title: "AUPP Academic Connect",
    type: "Software Development",
    description:
      "A desktop app for arranging extra lectures. Students can find professors, book individual or group sessions, and track requests; professors manage their availability and bookings.",
    goal: "Help students arrange extra lectures and help professors manage availability and bookings.",
    outcome:
      "A desktop booking workflow for students and professors, with individual and group sessions.",
    roleSection: {
      label: "MY CONTRIBUTION",
      text: "Front-end and database design",
    },
    contributors: [
      { name: "CHHAI Sokheng", role: "Front-end design and Figma" },
      { name: "MOEUN Ratharun", role: "Planning and report" },
      { name: "PHAUT Sovannvatanak", role: "Front-end and database design" },
    ],
    highlights: [
      "Find professors and request individual or group sessions.",
      "Track lecture requests and bookings.",
      "Manage professor availability through the desktop app.",
    ],
    tags: [
      "Software Development",
      "Python",
      "Tkinter",
      "SQLite",
      "Dark Theme",
    ],
    metric: "1–10",
    metricLabel: "group seats",
    color: "#c9ff45",
    image: "/projects/cs_a.webp",
    imageAlt: "AUPP Academic Connect desktop booking app preview",
    url: "https://github.com/HENGtech147/CS-A-Final-Project/tree/sqlite-db-dark-theme",
    linkLabel: "Open GitHub branch",
  },
  {
    id: "C3",
    cardNumber: "03",
    eyebrow: "Java · Course project",
    title: "CineBot",
    type: "Software Development",
    description:
      "A terminal cinema ticket chatbot that understands natural sentences, guides movie and seat bookings, and saves receipts for later lookup.",
    goal: "Guide a customer through cinema ticket booking and receipt lookup in a terminal conversation.",
    outcome:
      "A Java chatbot that supports movie selection, seat booking, snack orders, checkout, and saved receipt lookup.",
    roleSection: {
      label: "PROJECT ACCESS",
      text: "Source code is not published online.",
    },
    highlights: [
      "Find movies and showtimes using titles, genres, or casual phrases.",
      "Book seats, order snacks, and confirm a receipt.",
      "Look up saved receipts by receipt ID or customer details.",
    ],
    tags: ["Java", "Software Development", "Chatbot", "CSV Persistence"],
    metric: "CLI",
    metricLabel: "booking assistant",
    color: "#ff8f70",
    image: "/projects/java.webp",
    imageAlt: "CineBot terminal cinema ticket chatbot preview",
    askHref: "#contact",
  },
  {
    id: "C4",
    cardNumber: "04",
    eyebrow: "Computer Science Survey · Team project",
    title: "Inventory Management System",
    type: "Software Development",
    cardDescription:
      "A Python console app for adding products, updating stock, searching inventory, and flagging items that need restocking.",
    description:
      "A team-built inventory tool for small shops and store staff. It keeps product names, quantities, and prices in one place, with a low-stock alert for items at or below 10 units.",
    goal:
      "Make everyday stock tracking clearer and reduce missed restocks and quantity-entry mistakes.",
    outcome:
      "Four inventory workflows—add products, update quantities, search by name, and flag low stock—with input checks that block invalid values and overselling.",
    roleSection: {
      label: "MY CONTRIBUTION",
      text: "Updated quantities through restocking, sales, or exact counts, with validation to prevent negative stock and overselling.",
    },
    contributors: [
      { name: "HOK Meng", role: "Add products and validate new entries" },
      {
        name: "PHAUT Sovannvatanak",
        role: "Update quantities and prevent overselling",
      },
      { name: "KHOV Seangngy", role: "Search by partial product name" },
      {
        name: "HENG Sovathanak",
        role: "Flag low stock and build the main menu loop",
      },
      {
        name: "SRENG Sereivadna",
        role: "Prepare the demo video, slides, and README",
      },
    ],
    caseStudy: {
      challenge:
        "Paper stock records can lead to incorrect counts and missed low-stock items for small shops.",
      approach:
        "Built a menu-driven Python program with product IDs, quantity and price validation, partial case-insensitive search, low-stock alerts, and three stock update actions: restock, sell, and set an exact quantity.",
      responsibleUse:
        "This is a course prototype. Inventory changes are held in memory while the program runs and are not saved between sessions, so it is not a persistent store-management system.",
    },
    highlights: [
      "Add products with generated IDs and checks for blank names, invalid numbers, and negative values.",
      "Restock items, record sales, or set a quantity directly; sales above available stock are blocked.",
      "Search product names with partial, case-insensitive matches.",
      "List products at or below the 10-unit low-stock threshold.",
    ],
    tags: ["Python", "Console App", "Inventory Management", "Input Validation"],
    cardTags: ["Python", "Inventory Management", "Input Validation"],
    metric: "4",
    metricLabel: "inventory workflows",
    color: "#f6c177",
    image: "/projects/cs_survey.webp",
    imageAlt:
      "Illustrated inventory management project cover with a stock table and low-stock alert",
    askHref: "#contact",
  },
]

export const experience: ExperienceItem[] = [
  {
    period: "CURRENT",
    role: "B.S. Artificial Intelligence",
    company: "AUPP",
    logo: "/universities/aupp.png",
    note: "Studying intelligent systems, data analysis, machine learning, and deep learning.",
  },
  {
    period: "CURRENT",
    role: "B.A. English Literature",
    company: "IFL, RUPP",
    logo: "/universities/ifl.png",
    note: "Exploring literature, language, and communication alongside technical study.",
  },
  {
    period: "ONGOING",
    role: "Independent Projects",
    company: "Data & AI",
    note: "Building practical analytics and machine-learning projects that make results clear.",
  },
]

export const certifications: Certification[] = [
  {
    id: "01",
    title: "Google AI Professional Certificate",
    issuer: "Google · Coursera",
    date: "JUL 2026",
    summary:
      "7-course specialization focused on applied AI for data analysis, coding, research, and responsible AI workflows.",
    tags: ["Applied AI", "Data Analysis", "7 Courses"],
    image: "/certificates/google-ai.webp",
    imageAlt: "Google AI Professional Certificate from Coursera",
    url: "https://www.coursera.org/account/accomplishments/specialization/3H4Q0TDWZRNN",
  },
  {
    id: "02",
    title: "Databases and SQL for Data Science with Python",
    issuer: "IBM · Coursera",
    date: "JUL 2026",
    summary:
      "Relational database fundamentals, SQL querying, and working with SQL databases in Python for data analysis.",
    tags: ["SQL", "Databases", "Python"],
    image: "/certificates/ibm-sql.webp",
    imageAlt: "IBM Databases and SQL for Data Science with Python Certificate",
    url: "https://www.coursera.org/account/accomplishments/records/UH2MIAAMUA6V",
  },
  {
    id: "03",
    title: "Crash Course on Python",
    issuer: "Google · Coursera",
    date: "MAY 2026",
    summary:
      "Core Python programming foundations, data structures, and practical scripting for automation and analysis.",
    tags: ["Python", "Programming"],
    image: "/certificates/google-python.webp",
    imageAlt: "Google Crash Course on Python Certificate",
    url: "https://www.coursera.org/account/accomplishments/records/YKCXPIULH3EG",
  },
]

export const techGroups: TechGroup[] = [
  {
    number: "01",
    title: "Languages",
    items: [
      ["Python", "python.svg"],
      ["R", "r.svg"],
      ["SQL", "sql.svg"],
      ["C++", "cplusplus.svg"],
      ["Java", "java.svg"],
      ["MATLAB", "matlab.svg"],
      ["HTML5", "html5.svg"],
      ["CSS3", "css3.svg"],
      ["LaTeX", "latex.svg"],
    ],
  },
  {
    number: "02",
    title: "Libraries",
    items: [
      ["NumPy", "numpy.svg"],
      ["Pandas", "pandas.svg"],
      ["Matplotlib", "matplotlib.svg"],
      ["Plotly", "plotly.svg"],
      ["Seaborn", "seaborn.svg"],
      ["Scikit-learn", "scikitlearn.svg"],
      ["Statsmodels", "statsmodels.svg"],
      ["SciPy", "scipy.svg"],
      ["Streamlit", "streamlit.svg"],
    ],
  },
  {
    number: "03",
    title: "Platforms",
    items: [
      ["PostgreSQL", "postgresql.svg"],
      ["SQLite", "sqlite.svg"],
      ["Excel", "excel.svg"],
      ["Power BI", "powerbi.svg"],
      ["Jupyter", "jupyter.svg"],
    ],
  },
  {
    number: "04",
    title: "Tools & Deploy",
    items: [
      ["GitHub", "github.svg"],
      ["Kaggle", "kaggle.svg"],
      ["Docker", "docker.svg"],
      ["Vercel", "vercel.svg"],
      ["Git", "git.svg"],
    ],
  },
]
