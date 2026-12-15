// Replace the sample text in this file with your own details. Write it the way
// you would introduce yourself to someone, rather than like a company bio.
export const siteContent = {
  name: "Joanne Kim",
  initials: "JK",
  role: "Software Engineer",
  introduction:
    "I’m a Computer Science major with a Computational Biology minor at the University of Colorado Boulder. I am an aspiring software engineer who enjoys learning new tools, figuring out how things work, and turning ideas into useful applications.",
  personalNote:
    "",
  location: "Boulder, CO",
  portrait: "",
  portraitAlt: "Portrait of Joanne Kim",
  resumeUrl: "/resume.pdf",
  email: "joannekim806@gmail.com",
  socialLinks: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/jnnkim" },
    { label: "GitHub", href: "https://github.com/jnnkim1" },
  ],
  projects: [
    {
      id: "agentic-ai",
      number: "01",
      title: "Agentic AI Benchmarking Framework",
      type: "Research project",
      description:
        "A multi-agent benchmarking framework that evaluates the performance of agentic AI systems on automating research, code generation, model benchmarking, and reporting results for EHR diagnosis prediction.",
      learnings: [
        "Using LangChain and Azure OpenAI Service to build a multi-agent system",
        "Building a reproducible Docker-based ML evaluation pipeline for training and benchmarking predictive models using accuracy, precision, recall, F1 score, AUROC, and Brier score",
        "Evaluating model reliability, document assumptions, and assessing LLM-generated analytical workflows",
      ],
      href: "https://github.com/jackandrescerullo/agentic-benchmarking-ehr",
    },
    {
      id: "idx-property-search",
      number: "02",
      title: "IDX Property Search Platform",
      type: "Full-stack application",
      description:
        "A Zillow/Redfin-style property search application built with React, Express, and a Dockerized MySQL database, supporting responsive search and detailed exploration across more than 40,000 real MLS listings.",
      learnings: [
        "Designed a connection-pooled Express API with paginated, filterable property endpoints backed by composite database indexes",
        "Built unit-tested filters, ellipsis pagination, property detail pages, a photo carousel, a lightbox gallery, and embedded Google Maps",
        "Resolved inconsistencies across JSON, coordinates, and database records while developing responsive listings, maps, and galleries",
      ],
      href: "https://github.com/jnnkim1/IDX-Exchange-SDE",
    },
    {
      id: "mancala-ai",
      number: "03",
      title: "Mancala AI",
      type: "Adversarial search",
      description:
        "A Python implementation of Mancala with complete game rules and AI players powered by minimax and alpha-beta pruning. I tested search depths, benchmarked performance, and compared the agents against random play.",
      learnings: [
        "Implemented state transitions for captures, extra turns, terminal scoring, move validation, and reproducible game simulations",
        "Adapted minimax and alpha-beta search to Mancala's continuation rule instead of assuming the players always alternate",
        "Achieved win rates of 98%, 99%, and 100% at depths 2, 5, and 10; alpha-beta made the depth-5 benchmark about 9.5 times faster than minimax",
      ],
      href: "",
    },
    {
      id: "targeted-vaccination",
      number: "04",
      title: "Targeted Vaccination with Missing Data",
      type: "Course research project",
      description:
        "A simulation study comparing vaccination strategies across high-school, primary-school, workplace, and synthetic contact networks when people or connections are missing from the available data.",
      learnings: [
        "Built empirical and Watts-Strogatz contact networks and simulated disease spread with a discrete-time SIR model",
        "Compared degree, random, acquaintance, updating-acquaintance, and hybrid strategies using paired tests, Holm correction, and confidence intervals",
        "Found that the hybrid strategy improved on degree targeting in seven of eight severe hub-biased conditions across the workplace and primary-school networks",
      ],
      href: "/projects/targeted-vaccination-paper.pdf",
    },
    {
      id: "recipe-book",
      number: "05",
      title: "Recipe Book",
      type: "CRUD application",
      description:
        "A full-stack Next.js recipe manager where users can create accounts, save and search personal recipes, edit or delete entries, and follow an interactive Cook Mode that scales ingredient quantities, tracks cooking progress, and saves reviews and dish photos.",
      learnings: [
        "Built account-based recipe CRUD with Next.js API routes, NextAuth, MongoDB, and image uploads",
        "Created searchable recipe cards and detail modals with ingredient and instruction views plus edit and delete controls",
        "Designed a four-stage Cook Mode with half and double quantity scaling, checklists, review and photo uploads, and a cooking history log",
      ],
      href: "https://github.com/jnnkim1/recipe-app",
    },
  ],
  // Add another object to this array whenever you want a new experience card.
  experiences: [
    {
      program: "Software Engineering Intern",
      organization: "IDX Exchange",
      date: "Fall 2026",
      description:
        "Built and shipped a full-stack property search product during a remote software engineering internship, working across the React interface, Express API, and MySQL data layer.",
      highlights: [
        "Developed an indexed, filterable API over more than 40,000 MLS property listings",
        "Created responsive listing and detail pages with pagination, maps, carousels, and lightbox galleries",
        "Wrote unit tests and resolved inconsistencies across JSON, coordinates, and database records",
      ],
      finalProject: {
        title: "IDX Property Search Platform",
        role: "Full-stack development",
        description:
          "This application was developed during my IDX Exchange internship. See the Projects section for the complete project overview.",
        technologies: ["React", "Express", "MySQL", "Docker"],
        href: "/projects",
        projectId: "idx-property-search",
      },
    },
    {
      program: "Undergraduate Researcher",
      organization: "Colorado Summer Institute in Biostatistics (CoSIBS)",
      date: "Summer 2026",
      description:
        "Conducted biomedical data science research using R, statistical modeling, and machine learning to analyze healthcare data and evaluate predictive models.",
      highlights: [
        "Collaborated with biostatisticians and biomedical researchers to assess model performance, reliability, and reproducibility",
        "Participated in a collaborative data science hackathon, developing statistical solutions to open-ended research problems",
      ],
      finalProject: {
        title: "Agentic AI Benchmarking Framework",
        role: "CoSIBS final research project",
        description:
          "This project was completed during CoSIBS. See the Projects section for the full description and what I learned while building it.",
        technologies: ["LangChain", "Azure OpenAI", "Docker"],
        href: "/projects",
        projectId: "agentic-ai",
      },
    },
  ],
  about: [
    "",
  ],
  personalDetails: [
    {
      title: "Right now",
      text: "I am currently preparing to finish my degree in 2027, and I am also looking for full time software engineering positions.",
    },
    {
      title: "Away from my desk",
      text: "I love crafting, gardening, traveling, learning about new topics, cooking, and playing with my dog.",
    },
    {
      title: "I’ll always talk about",
      text: "I love animals and have a hoard of backyard squirrels I love to talk about. I also love discussing biological and psychological topics.",
    },
  ],
};
