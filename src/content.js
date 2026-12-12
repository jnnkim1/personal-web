// Replace the sample text in this file with your own details. Write it the way
// you would introduce yourself to someone, rather than like a company bio.
export const siteContent = {
  name: "Joanne Kim",
  initials: "JK",
  role: "Software Engineer",
  introduction:
    "Hello! I’m a Computer Science major with a Computational Biology minor at the University of Colorado Boulder. I am an aspiring software engineer who enjoys learning new tools, figuring out how things work, and turning ideas into useful applications.",
  personalNote:
    "I’m still building and learning as I go. Here’s a look at what I’ve made so far and what each project taught me.",
  location: "Boulder, CO",
  portrait: "",
  portraitAlt: "Portrait of Joanne Kim",
  resumeUrl: "/resume.pdf",
  email: "joannekim806@gmail.com",
  socialLinks: [
    { label: "LinkedIn", href: "https://www.linkedin.com/jnnkim" },
    { label: "GitHub", href: "https://github.com/jnnkim1" },
  ],
  projects: [
    {
      id: "agentic-ai",
      number: "01",
      title: "Agentic AI Benchmarking Framework",
      type: "Research project · Benchmarking framework",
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
      type: "Internship project · Full-stack application",
      description:
        "A Zillow/Redfin-style property search application built with React, Express, and a Dockerized MySQL database, supporting responsive search and detailed exploration across more than 40,000 real MLS listings.",
      learnings: [
        "Designed a connection-pooled Express API with paginated, filterable property endpoints backed by composite database indexes",
        "Built unit-tested filters, ellipsis pagination, property detail pages, a photo carousel, a lightbox gallery, and embedded Google Maps",
        "Resolved inconsistencies across JSON, coordinates, and database records while developing responsive listings, maps, and galleries",
      ],
      href: "",
    },
    {
      id: "mancala-ai",
      number: "03",
      title: "Mancala AI",
      type: "Course project · Adversarial search",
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
      type: "Course research project · Network science",
      description:
        "A simulation study comparing vaccination strategies across high-school, primary-school, workplace, and synthetic contact networks when people or connections are missing from the available data.",
      learnings: [
        "Built empirical and Watts-Strogatz contact networks and simulated disease spread with a discrete-time SIR model",
        "Compared degree, random, acquaintance, updating-acquaintance, and hybrid strategies using paired tests, Holm correction, and confidence intervals",
        "Found that the hybrid strategy improved on degree targeting in seven of eight severe hub-biased conditions across the workplace and primary-school networks",
      ],
      href: "",
    },
    {
      id: "recipe-book",
      number: "05",
      title: "Recipe Book",
      type: "Learning project · CRUD application",
      description:
        "A straightforward recipe organizer where people can add, view, update, and delete recipes. It’s a simple app, but building the complete flow taught me how the pieces of an application work together.",
      learnings: [
        "Designing forms that are clear and easy to use",
        "Keeping create, edit, and delete states predictable",
        "Following one feature from the interface through the data flow",
      ],
      href: "",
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
        href: "#projects",
        projectId: "idx-property-search",
      },
    },
    {
      program: "Undergraduate Researcher",
      organization: "Colorado Summer Institute in Biostatistics (CoSIBS)",
      date: "Summer 2026",
      description:
        "Briefly explain what the program focused on, what you worked on, and the part of the experience that mattered most to you.",
      highlights: [
        "A skill or technology you practiced",
        "A project, workshop, or team experience",
        "Something the program helped you understand better",
      ],
      finalProject: {
        title: "Agentic AI Benchmarking Framework",
        role: "CoSIBS final research project",
        description:
          "This project was completed during CoSIBS. See the Projects section for the full description and what I learned while building it.",
        technologies: ["LangChain", "Azure OpenAI", "Docker"],
        href: "#projects",
        projectId: "agentic-ai",
      },
    },
  ],
  about: [
    "I’m someone who likes turning half-formed ideas into things people can actually see, use, and enjoy. I care about the thinking behind the work just as much as the finished result.",
    "Add a few honest details here: how you found your way into this work, what you notice that other people miss, or what you can happily spend hours learning about.",
  ],
  personalDetails: [
    {
      title: "Right now",
      text: "Curerntly I am preparing to finish my degree in 2027, and I am also looking for full time software engineering positions.",
    },
    {
      title: "Away from my desk",
      text: "I love crafting, gardening, learning about new topics, cooking, and playing with my dog!",
    },
    {
      title: "I’ll always talk about",
      text: "I love animals and have a hoard of backyard squirrels I love to talk about. I also love to talk about biology and psychology.",
    },
  ],
};
