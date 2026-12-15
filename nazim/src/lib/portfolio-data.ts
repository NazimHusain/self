export type PortfolioPath = "/" | "/about" | "/projects" | "/skills" | "/contact";

export const profile = {
  name: "Nazim Husain",
  role: "Software Developer | Full-Stack & Automation Engineer",
  email: "nazimhusain325@gmail.com",
  phoneDisplay: "+91 90128 26369",
  phoneHref: "tel:+919012826369",
  location: "Manesar, India",
  linkedin: "https://www.linkedin.com/",
  github: "https://github.com/",
  resume: "/nazim-husain-resume.pdf",
};

export const assets = {
  hero: "https://gauravreact.netlify.app/static/media/portfolio-img.4b8e35389427edc02872.png",
  web: "https://gauravreact.netlify.app/static/media/web-img.767e68a124952c7ea9fae65badb21a8c.svg",
  projects: "https://gauravreact.netlify.app/static/media/service-1.7c7b13736bdda9feaf26.png",
  skills: "https://gauravreact.netlify.app/static/media/skill-2.f11c7d66b21331a56e1a.png",
  contact: "https://gauravreact.netlify.app/static/media/contact-2.89a1fda734ad71021e9048997c1deb48.svg",
};

export const navItems: { label: string; to: PortfolioPath }[] = [
  { label: "Home", to: "/" },
  { label: "About Me", to: "/about" },
  { label: "Projects", to: "/projects" },
  { label: "Skills", to: "/skills" },
  { label: "Contact Me", to: "/contact" },
];

export const projects = [
  {
    slug: "netsight",
    title: "NetSight Portal",
    subtitle: "Network Automation Platform",
    image: assets.projects,
    description:
      "A scalable Django and React platform for executing bulk commands across multi-vendor network devices, reducing manual configuration effort by approximately 20%.",
    details:
      "Built with Netmiko, SSH, Redis, Huey, LDAP authentication, and time-bound role-based access for secure read-only and configuration modes.",
    anchor: "experience-netsight",
  },
  {
    slug: "mis",
    title: "MIS Portal",
    subtitle: "Management Information System",
    image: assets.skills,
    description:
      "Backend APIs and dynamic dashboards for daily, weekly, and monthly reporting across multiple departments.",
    details:
      "Django REST Framework APIs validate, filter, transform, and deliver consistent data for real-time frontend visualization.",
    anchor: "experience-mis",
  },
  {
    slug: "sole-strategies",
    title: "Sole Strategies",
    subtitle: "Political Campaign Management Platform",
    image: assets.hero,
    description:
      "A scalable campaign management platform for creating, managing, and monitoring digital campaigns end-to-end.",
    details:
      "Includes relational voter data models, background tasks, push notifications, NGP VAN and PDI integrations, role-based access, and AWS deployment.",
    anchor: "experience-sole-strategies",
  },
  {
    slug: "metro-ride",
    title: "Metro Ride",
    subtitle: "E-Commerce Platform",
    image: assets.web,
    description:
      "A full-scale Django Oscar e-commerce platform for browsing, comparing, and purchasing electric scooters.",
    details:
      "Includes product and cart APIs, Stripe webhooks, inventory administration, scooter specifications, and product comparison workflows.",
    anchor: "experience-metro-ride",
  },
];

export const experiences = [
  {
    number: "01",
    company: "Bharti Airtel Private Limited — Manesar, India",
    role: "Automation Engineer",
    period: "Feb 2025 – Present",
    projects: [
      {
        id: "experience-netsight",
        name: "NetSight Portal — Network Automation Platform",
        bullets: [
          "Built a scalable full-stack network automation platform using Django and React, reducing manual configuration effort by approximately 20%.",
          "Integrated Netmiko to establish SSH connections and execute commands across multi-vendor network devices at scale.",
          "Implemented asynchronous task processing with Redis and Huey for long-running automation jobs.",
          "Designed time-bound RBAC with read-only and configuration modes, automatic deactivation, and user-level visibility.",
          "Implemented LDAP authentication for secure, centralized identity management.",
        ],
      },
      {
        id: "experience-mis",
        name: "MIS (Management Information System) Portal",
        bullets: [
          "Developed Django REST Framework APIs for dynamic dashboards and daily, weekly, and monthly multi-department reporting.",
          "Designed validation and processing logic to keep reports accurate and consistent across departments.",
          "Built APIs to fetch, filter, and transform data for real-time frontend visualization.",
        ],
      },
    ],
  },
  {
    number: "02",
    company: "Avi Root Info Solutions Pvt Ltd — Delhi, India",
    role: "Python Developer",
    period: "Oct 2021 – Jan 2025",
    projects: [
      {
        id: "experience-sole-strategies",
        name: "Sole Strategies — Political Campaign Management Platform",
        bullets: [
          "Developed a scalable Django platform for end-to-end digital campaign creation, management, and monitoring.",
          "Designed REST APIs, background task processing, push notifications, and relational models for users, campaigns, and voter data.",
          "Integrated NGP VAN and PDI to synchronize voter data for targeted campaign execution.",
          "Implemented role-based access for Admins, Team Leads, and Clients.",
          "Deployed and scaled the application on AWS EC2, S3, and RDS.",
        ],
      },
      {
        id: "experience-metro-ride",
        name: "Metro Ride — E-Commerce Platform",
        bullets: [
          "Developed a full-scale electric scooter e-commerce platform using Django Oscar.",
          "Designed REST APIs for product catalog, cart, and user workflows.",
          "Integrated Stripe payment webhooks for successful payments, failures, and refunds.",
          "Built an admin panel for products, inventory, pricing, speed, range, and battery specifications.",
          "Developed product comparison by price and key attributes.",
        ],
      },
    ],
  },
];

export const education = [
  {
    number: "01",
    school: "TMU University, Moradabad",
    degree: "Master of Computer Applications (MCA)",
    period: "2018 – 2020",
  },
  {
    number: "02",
    school: "TMU University, Moradabad",
    degree: "Bachelor of Computer Applications (BCA)",
    period: "2015 – 2018",
  },
];

export type SkillCategory = {
  id: string;
  title: string;
  skills: { name: string; description: string }[];
};

export const skillCategories: SkillCategory[] = [
  {
    id: "frontend",
    title: "Front-end Skills",
    skills: [
      { name: "ReactJS", description: "Building dynamic user interfaces and data-driven dashboards." },
      { name: "JavaScript", description: "Developing interactive browser experiences and API integrations." },
      { name: "HTML5", description: "Writing semantic, accessible page structures." },
      { name: "CSS3", description: "Styling responsive web applications across screen sizes." },
      { name: "Tailwind CSS", description: "Creating consistent interfaces with utility-first styling." },
      { name: "JWT Authentication", description: "Implementing secure token-based user authentication." },
      { name: "RBAC", description: "Building role-based interfaces and time-bound access controls." },
      { name: "REST API Integration", description: "Connecting frontend components to reliable data services." },
    ],
  },
  {
    id: "backend",
    title: "Back-end Skills",
    skills: [
      { name: "Python", description: "Developing scalable backend systems and automation tools." },
      { name: "Django", description: "Building production-grade full-stack web applications." },
      { name: "Django REST Framework", description: "Designing secure, scalable RESTful APIs." },
      { name: "Django Oscar", description: "Developing complete e-commerce and purchase workflows." },
      { name: "PostgreSQL", description: "Designing relational databases and optimizing queries." },
      { name: "MySQL & SQL", description: "Modeling data and improving database performance." },
      { name: "Django ORM", description: "Building robust relational models and efficient data access." },
      { name: "Query Optimization", description: "Reduced database load by 20–35% through SQL and API optimization." },
    ],
  },
  {
    id: "automation",
    title: "Automation & Cloud",
    skills: [
      { name: "AWS", description: "Deploying with EC2, S3, IAM, and RDS." },
      { name: "Docker", description: "Packaging applications for consistent deployment environments." },
      { name: "Celery, Redis & Huey", description: "Processing long-running jobs asynchronously and caching data." },
      { name: "Selenium", description: "Automating network data extraction and business workflows." },
      { name: "Netmiko & Paramiko", description: "Automating SSH connections and multi-vendor network devices." },
      { name: "Network Automation", description: "Working with SSH, BMC Remedy, IBM Netcool, and incident automation." },
      { name: "GitHub Actions", description: "Automating development workflows with Git and GitHub." },
      { name: "API Integrations", description: "Integrating Stripe, Firebase, NGP VAN, PDI, and LDAP." },
    ],
  },
  {
    id: "data",
    title: "Data & Machine Learning",
    skills: [
      { name: "Pandas", description: "Processing, cleaning, and transforming structured data." },
      { name: "NumPy", description: "Performing efficient numerical and data analysis operations." },
      { name: "Data Visualization", description: "Preparing data for clear, real-time dashboard reporting." },
      { name: "MIS Reporting", description: "Automating accurate daily, weekly, and monthly reports." },
      { name: "Supervised Learning", description: "Applying regression and classification techniques." },
      { name: "Unsupervised Learning", description: "Exploring patterns and grouping data with clustering." },
      { name: "Scikit-learn", description: "Building and evaluating machine learning models." },
      { name: "Random Forest & Boosting", description: "Using Random Forest, XGBoost, and LightGBM models." },
    ],
  },
];
