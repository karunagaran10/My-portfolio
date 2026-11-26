import React, { useState, useEffect, useRef, Fragment } from "react";
import { createRoot } from "react-dom/client";
import profileImage from "./assets/profile.jpg";
import goatTrackPreview from "./assets/goattrack-preview.svg";
import retroRacingImage from "./assets/retro.png";
import oneClickLogo from "./assets/onclick.png";
import powerBiImage from "./assets/powerbi.png";
import responsiveImage from "./assets/responsive.png";
import educationImage from "./assets/education.png";
import certificationImage from "./assets/certified.png";

/* ==========================================================================
   V KARUNAGARAN — NETFLIX-INSPIRED REACT 18 PORTFOLIO
   File: app.js
   Uses React.createElement with dependencies installed through npm.
   ========================================================================== */

(function () {
  "use strict";

  const h = React.createElement;

  /* ========================================================================
     HELPER: INLINE SVG ARTWORK GENERATORS
     ======================================================================== */

  // Clean atmospheric hero backdrop without duplicate title text
  function makeHeroBackdropSvg() {
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 900">
        <defs>
          <radialGradient id="glow1" cx="75%" cy="30%" r="55%">
            <stop offset="0%" stop-color="#E50914" stop-opacity="0.34"/>
            <stop offset="60%" stop-color="#141414" stop-opacity="0.1"/>
            <stop offset="100%" stop-color="#141414" stop-opacity="0"/>
          </radialGradient>
          <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#ffffff" stroke-opacity="0.035" stroke-width="1"/>
          </pattern>
        </defs>
        <rect width="1600" height="900" fill="#111111"/>
        <rect width="1600" height="900" fill="url(#grid)"/>
        <rect width="1600" height="900" fill="url(#glow1)"/>
      </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg.trim());
  }

  // Card thumbnail placeholder generator (replace URLs in PORTFOLIO_DATA below)
  function makePosterSvg(title, subtitle, accentHex = "#E50914", badge = "PLACEHOLDER") {
    const safeTitle = String(title).replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const safeSub = String(subtitle).replace(/&/g, "&amp;").replace(/</g, "&lt;");
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1b1b1b"/>
            <stop offset="55%" stop-color="#121212"/>
            <stop offset="100%" stop-color="${accentHex}" stop-opacity="0.35"/>
          </linearGradient>
        </defs>
        <rect width="800" height="450" fill="url(#g)"/>
        <circle cx="670" cy="95" r="140" fill="${accentHex}" opacity="0.16"/>
        <rect x="44" y="44" width="144" height="28" rx="4" fill="#000" fill-opacity="0.6" stroke="${accentHex}" stroke-opacity="0.8"/>
        <text x="116" y="63" text-anchor="middle" font-family="Arial,sans-serif" font-size="13" font-weight="700" fill="#ffffff" letter-spacing="1.5">${badge}</text>
        <rect x="44" y="295" width="76" height="4" fill="${accentHex}"/>
        <text x="44" y="346" font-family="Arial,sans-serif" font-size="36" font-weight="800" fill="#ffffff">${safeTitle}</text>
        <text x="44" y="384" font-family="Arial,sans-serif" font-size="18" fill="#b3b3b3">${safeSub}</text>
      </svg>`;
    return "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg.trim());
  }

  /* ========================================================================
     PORTFOLIO_DATA — SINGLE SOURCE OF TRUTH
     [REPLACE] Search "// REPLACE:" to swap screenshots, URLs, and placeholders.
     ======================================================================== */
  const PORTFOLIO_DATA = {
    owner: {
      name: "V KARUNAGARAN",
      role: "Python Full Stack Developer",
      location: "Chennai, India",
      email: "karunabenny10@gmail.com",
      phone: "+91-9059440062",
      github: "https://github.com/karunagaran10",
      linkedin: "https://www.linkedin.com/in/karunagaran1008",
      photo: profileImage,
      heroBackdrop: makeHeroBackdropSvg(),
      showreel: {
        title: "Developer Showreel (2026)",
        match: "100% Authentic",
        year: "2026",
        badge: "HD Showreel",
        role: "Python Full Stack & Data Analytics",
        description:
          "[PLACEHOLDER SHOWREEL] Replace this modal with your recorded 60-second walkthrough covering GoatTrack, Retro Car Racing, ONECLICK, and your Power BI dashboards.",
        tools: ["Python", "Django", "React.js", "Node.js", "MySQL", "Power BI"],
        results: [
          "3 full-stack projects with authentication, role-based access & CRUD",
          "2 industry internships (Frontend Web Dev & Data Analytics)",
          "MCA (Pursuing) & B.Sc Computer Science (CGPA: 7.88/10)"
        ],
        image: makePosterSvg("SHOWREEL PREVIEW", "Replace with Loom / YouTube / MP4 walkthrough", "#E50914", "PLAYING DEMO"),
        liveUrl: "#replace-showreel-url", // REPLACE: Link to hosted showreel video
        repoUrl: "https://github.com/karunagaran10"
      }
    },

    profiles: {
      recruiter: {
        label: "Recruiter",
        color: "#E50914",
        kicker: "FOR HIRING TEAMS • PYTHON FULL STACK DEVELOPER",
        pitch:
          "Entry-level Python Full Stack Developer skilled in Python, Django, React.js, Node.js, and MySQL with JWT auth and RBAC experience. Completed two internships in Frontend Development and Power BI Analytics—ready to contribute from day one."
      },
      client: {
        label: "Client",
        color: "#0071EB",
        kicker: "FOR BUSINESS OWNERS • END-TO-END WEB & DATA SOLUTIONS",
        pitch:
          "I turn business workflows into fast, mobile-friendly web platforms and interactive Power BI dashboards. From booking portals to inventory & financial trackers, I deliver reliable software built for real users."
      },
      collaborator: {
        label: "Collaborator",
        color: "#E87C03",
        kicker: "FOR BUILDERS & DEVS • FULL STACK & API ENGINEERING",
        pitch:
          "Always excited to partner on full-stack web apps, RESTful APIs, interactive HTML5 Canvas builds, and data-driven products. Clean Git workflows, modular code, and fast iteration."
      }
    },

    trendingProjects: [
      {
        id: "goattrack",
        title: "GoatTrack — Farm Management",
        subtitle: "React + Node + MySQL",
        match: "99% Match",
        year: "2026",
        isPlaceholder: true, // REPLACE: Set false after adding real screenshots & live URL
        badge: "CONCEPT PREVIEW",
        tags: ["React.js", "Node.js", "MySQL", "JWT"],
        shortDesc: "Livestock management system with role-based access (Admin, Staff, Vet), health alerts, and CSV financial reports.",
        description:
          "[PLACEHOLDER MEDIA — REAL RESUME PROJECT] Built a smart goat farm management system featuring role-based access control for Admin, Staff, and Veterinarian accounts, automated vaccination alerts, breeding logs, and sales/expense CSV exports.",
        tools: ["React.js", "Node.js", "Express.js", "SQLite", "MySQL", "JWT Authentication"],
        results: [
          "3-tier role-based access control (Admin, Staff, Veterinarian)",
          "Goat registration, health tracking, vaccination alerts & movement logs",
          "Sales & expense tracking, financial reports, and CSV export"
        ],
        role: "Full Stack Developer",
        image: goatTrackPreview,
        screenshots: [goatTrackPreview],
        liveUrl: "#replace-live-url", // REPLACE
        repoUrl: "https://github.com/karunagaran10" // REPLACE
      },
      {
        id: "retro-racing",
        title: "Retro Car Racing",
        subtitle: "Canvas Game • MongoDB",
        match: "96% Match",
        year: "2026",
        isPlaceholder: false,
        badge: "GAMEPLAY SCREENSHOT",
        tags: ["HTML5 Canvas", "JavaScript", "MongoDB"],
        shortDesc: "Interactive 2D arcade racing game with progressive difficulty, dynamic obstacles, and a global MongoDB leaderboard.",
        description:
          "Developed an interactive 2D retro racing game powered by HTML5 Canvas and JavaScript, connected to a Node.js/Express.js API and MongoDB for JWT-authenticated global high scores.",
        tools: ["HTML5", "CSS3", "JavaScript", "Node.js", "Express.js", "MongoDB", "JWT"],
        results: [
          "Smooth 2D Canvas rendering loop with collision detection",
          "JWT-based player authentication and persistent MongoDB leaderboard",
          "Dynamic obstacle generation and progressive difficulty scaling"
        ],
        role: "Game & Backend Developer",
        image: retroRacingImage,
        screenshots: [retroRacingImage],
        liveUrl: "#replace-live-url", // REPLACE
        repoUrl: "https://github.com/karunagaran10" // REPLACE
      },
      {
        id: "oneclick",
        title: "ONECLICK — Local Services",
        subtitle: "Django • MySQL • Bootstrap",
        match: "97% Match",
        year: "2025",
        isPlaceholder: false,
        badge: "PROJECT LOGO",
        tags: ["Python", "Django", "MySQL", "Bootstrap 5"],
        shortDesc: "Responsive home-service discovery and booking platform for plumbing, electrical, cleaning, and AC repair.",
        description:
          "Designed a responsive platform for discovering local home-service professionals across plumbing, electrical, cleaning, and AC repair with intuitive booking flows.",
        tools: ["Python", "Django", "MySQL", "HTML5", "CSS3", "Bootstrap 5", "JavaScript"],
        results: [
          "Service discovery categories for plumbing, electrical, cleaning & AC repair",
          "Responsive Bootstrap 5 booking workflows across mobile and desktop",
          "Relational MySQL database integrated via Django ORM"
        ],
        role: "Python Full Stack Developer",
        image: oneClickLogo,
        screenshots: [oneClickLogo],
        liveUrl: "#replace-live-url", // REPLACE
        repoUrl: "https://github.com/karunagaran10" // REPLACE
      },
      {
        id: "placeholder-4",
        title: "[Placeholder] E-Commerce API",
        subtitle: "Replace With Project #4",
        match: "95% Match",
        year: "2026",
        isPlaceholder: true,
        badge: "PLACEHOLDER",
        tags: ["Django REST", "React", "MySQL"],
        shortDesc: "Placeholder project slot #4 — replace with your next full-stack application or case study.",
        description:
          "[PLACEHOLDER CONTENT — REPLACE THIS PROJECT] Use this slot for a 4th flagship project. Edit PORTFOLIO_DATA.trendingProjects inside app.js.",
        tools: ["Python", "Django REST Framework", "React.js", "MySQL"],
        results: [
          "[REPLACE] Add measurable outcome #1",
          "[REPLACE] Add core architectural feature #2"
        ],
        role: "[REPLACE Role]",
        image: makePosterSvg("Project Slot #4", "Replace Title, Desc & Screenshot", "#6E3AFF", "PLACEHOLDER #4"),
        screenshots: [makePosterSvg("Placeholder Shot", "Replace with UI screenshot", "#6E3AFF", "SCREENSHOT 1")],
        liveUrl: "#replace-live-url",
        repoUrl: "https://github.com/karunagaran10"
      },
      {
        id: "placeholder-5",
        title: "[Placeholder] BI Sales Pulse",
        subtitle: "Replace With Project #5",
        match: "94% Match",
        year: "2026",
        isPlaceholder: true,
        badge: "PLACEHOLDER",
        tags: ["Power BI", "SQL", "Data Prep"],
        shortDesc: "Placeholder project slot #5 — showcase an interactive Power BI dashboard or SQL analytics pipeline here.",
        description:
          "[PLACEHOLDER CONTENT — REPLACE THIS PROJECT] Ideal for a Power BI executive dashboard or Python data-cleaning project.",
        tools: ["Microsoft Power BI", "SQL", "Python", "Data Cleaning"],
        results: [
          "[REPLACE] Consolidated multi-source CSV/SQL tables into clean KPI views",
          "[REPLACE] Highlighted regional revenue trends"
        ],
        role: "[REPLACE Role]",
        image: powerBiImage,
        screenshots: [powerBiImage],
        liveUrl: "#replace-live-url",
        repoUrl: "https://github.com/karunagaran10"
      },
      {
        id: "placeholder-6",
        title: "[Placeholder] AI Study Hub",
        subtitle: "Replace With Project #6",
        match: "92% Match",
        year: "2026",
        isPlaceholder: true,
        badge: "PLACEHOLDER",
        tags: ["React", "Node.js", "REST API"],
        shortDesc: "Placeholder project slot #6 — swap in your latest hack-day build, automation tool, or open-source repo.",
        description:
          "[PLACEHOLDER CONTENT — REPLACE THIS PROJECT] Use this 6th card to complete your top showcase row.",
        tools: ["React.js", "Node.js", "Express.js", "MongoDB"],
        results: ["[REPLACE] Add user impact or speed benchmark"],
        role: "[REPLACE Role]",
        image: makePosterSvg("Project Slot #6", "Replace With Latest Build", "#C8235D", "PLACEHOLDER #6"),
        screenshots: [makePosterSvg("Placeholder Preview", "Replace with app screenshot", "#C8235D", "SCREENSHOT 1")],
        liveUrl: "#replace-live-url",
        repoUrl: "https://github.com/karunagaran10"
      }
    ],

    continueWatching: [
      {
        id: "cw-1",
        title: "[WIP] GoatTrack v2 Mobile UI",
        subtitle: "78% Complete",
        progress: 78,
        isPlaceholder: true,
        badge: "IN PROGRESS • 78%",
        tags: ["React.js", "PWA", "Charts"],
        shortDesc: "Adding offline-first farm logging and visual herd analytics charts to GoatTrack.",
        description: "[PLACEHOLDER — ONGOING PROJECT] Upgrading GoatTrack with responsive mobile cards and herd analytics.",
        tools: ["React.js", "Express.js", "MySQL"],
        results: ["Core API finalized", "Mobile offline cache in QA"],
        role: "Solo Full Stack Developer",
        image: makePosterSvg("GoatTrack v2", "Ongoing Mobile & Analytics Upgrade", "#E50914", "78% WATCHED"),
        screenshots: [makePosterSvg("v2 Wireframe", "Replace with WIP screenshot", "#E50914", "WIP PREVIEW")],
        liveUrl: "#replace-live-url",
        repoUrl: "https://github.com/karunagaran10"
      },
      {
        id: "cw-2",
        title: "[WIP] Django SaaS Starter",
        subtitle: "62% Complete",
        progress: 62,
        isPlaceholder: true,
        badge: "IN PROGRESS • 62%",
        tags: ["Python", "Django", "JWT"],
        shortDesc: "Reusable multi-role authentication boilerplate with REST APIs and MySQL migrations.",
        description: "[PLACEHOLDER — ONGOING PROJECT] Building a clean starter kit with RBAC and JWT refresh tokens.",
        tools: ["Python", "Django", "REST API", "MySQL"],
        results: ["Auth & RBAC module completed", "Writing unit tests"],
        role: "Author",
        image: makePosterSvg("Django Starter", "RBAC + JWT API Boilerplate", "#0071EB", "62% WATCHED"),
        screenshots: [makePosterSvg("API Docs", "Replace with Swagger preview", "#0071EB", "WIP PREVIEW")],
        liveUrl: "#replace-live-url",
        repoUrl: "https://github.com/karunagaran10"
      },
      {
        id: "cw-3",
        title: "[WIP] Power BI Retail Suite",
        subtitle: "45% Complete",
        progress: 45,
        isPlaceholder: true,
        badge: "IN PROGRESS • 45%",
        tags: ["Power BI", "SQL", "ETL"],
        shortDesc: "Interactive retail KPI workbook transforming raw sales datasets into executive insights.",
        description: "[PLACEHOLDER — ONGOING PROJECT] Expanding data cleaning and DAX measure templates.",
        tools: ["Microsoft Power BI", "SQL", "Data Transformation"],
        results: ["Data cleaning pipeline built", "Interactive drill-through pages in progress"],
        role: "Data Analyst",
        image: makePosterSvg("Power BI Suite", "Retail Trend & KPI Modeling", "#00A88F", "45% WATCHED"),
        screenshots: [makePosterSvg("KPI Draft", "Replace with Power BI report shot", "#00A88F", "WIP PREVIEW")],
        liveUrl: "#replace-live-url",
        repoUrl: "https://github.com/karunagaran10"
      },
      {
        id: "cw-4",
        title: "[WIP] MCA Capstone Concept",
        subtitle: "30% Complete",
        progress: 30,
        isPlaceholder: true,
        badge: "IN PROGRESS • 30%",
        tags: ["Python", "AI Fundamentals", "React"],
        shortDesc: "Early research and prototype combining full-stack web delivery with applied AI workflows.",
        description: "[PLACEHOLDER — ONGOING PROJECT] Initial architecture exploration for MCA graduate project.",
        tools: ["Python", "React.js", "REST APIs"],
        results: ["Problem statement scoped", "Prototype wireframe drafted"],
        role: "Lead Developer",
        image: makePosterSvg("MCA Capstone", "Full Stack + Applied AI Concept", "#E87C03", "30% WATCHED"),
        screenshots: [makePosterSvg("Architecture", "Replace with system diagram", "#E87C03", "WIP PREVIEW")],
        liveUrl: "#replace-live-url",
        repoUrl: "https://github.com/karunagaran10"
      }
    ],

    top10Skills: [
      { rank: 1, name: "Python & Django", tag: "Backend Core", sub: "REST APIs, ORM, Auth", tools: ["Python", "Django", "OOP", "Data Structures"], desc: "Primary backend language and web framework used across ONECLICK and full-stack REST services." },
      { rank: 2, name: "React.js", tag: "Frontend UI", sub: "Components & State", tools: ["React.js", "Hooks", "SPA", "Responsive UI"], desc: "Built interactive role-based frontends such as GoatTrack with clean component architecture." },
      { rank: 3, name: "JavaScript (ES6+)", tag: "Core Language", sub: "DOM & Canvas 2D", tools: ["JavaScript", "DOM Manipulation", "HTML5 Canvas", "Async/Await"], desc: "Used for client-side validation, API integration, and 2D game loops in Retro Car Racing." },
      { rank: 4, name: "Node.js & Express", tag: "Server Runtime", sub: "REST & Middleware", tools: ["Node.js", "Express.js", "JWT", "REST API Integration"], desc: "Built scalable API backends powering both GoatTrack and Retro Car Racing leaderboards." },
      { rank: 5, name: "MySQL & SQLite", tag: "Relational DB", sub: "Schemas & CRUD", tools: ["MySQL", "SQLite", "SQL", "CRUD Operations"], desc: "Designed normalized relational tables, joins, and reporting queries for multi-user apps." },
      { rank: 6, name: "MongoDB", tag: "NoSQL DB", sub: "Document Store", tools: ["MongoDB", "Express.js", "Leaderboard Storage"], desc: "Managed flexible document collections for user accounts and global gaming leaderboards." },
      { rank: 7, name: "HTML5 & CSS3", tag: "Web Foundations", sub: "Semantic & Grid/Flex", tools: ["HTML5", "CSS3", "Accessibility", "Animations"], desc: "Crafted responsive, accessible interfaces validated during Frontend Web Developer internship." },
      { rank: 8, name: "Bootstrap 5", tag: "UI Framework", sub: "Mobile-First Layouts", tools: ["Bootstrap", "Responsive Web Design", "Forms"], desc: "Rapidly prototyped mobile-friendly pages and booking interfaces in ONECLICK and client tasks." },
      { rank: 9, name: "Microsoft Power BI", tag: "Data Analytics", sub: "Dashboards & ETL", tools: ["Microsoft Power BI", "Data Cleaning", "Visualizations"], desc: "Created interactive business insight dashboards during 5-month Data Analytics internship." },
      { rank: 10, name: "Git, GitHub & Tools", tag: "Workflow", sub: "Version Control & IDEs", tools: ["Git", "GitHub", "VS Code", "PyCharm"], desc: "Maintained clean commit histories, collaborative branching, and productive Python/JS debugging." }
    ],

    clientWins: [
      {
        id: "win-analytics",
        title: "Power BI Insights — Scholars' Minds",
        subtitle: "Data Analytics Internship",
        match: "Dec 2025 – Apr 2026",
        isPlaceholder: false,
        badge: "INTERNSHIP WIN",
        tags: ["Power BI", "Data Cleaning", "Reporting"],
        shortDesc: "Transformed raw datasets into interactive Power BI dashboards uncovering actionable business trends.",
        description:
          "During my Data Analytics Internship at Scholars' Minds, I cleaned and transformed multi-source datasets and built interactive Power BI dashboards tailored for fast stakeholder decision-making.",
        tools: ["Microsoft Power BI", "Data Cleaning", "Data Transformation", "Trend Analysis"],
        results: [
          "Automated clean reporting views replacing manual spreadsheet checks",
          "Surfaced key trend indicators and business insights via interactive filters"
        ],
        role: "Data Analytics Intern",
        image: makePosterSvg("Power BI Reporting", "Scholars' Minds • Dec 2025 – Apr 2026", "#00A88F", "CASE STUDY"),
        screenshots: [makePosterSvg("Dashboard View", "Replace with sanitized dashboard sample", "#00A88F", "CASE STUDY")],
        liveUrl: "https://www.linkedin.com/in/karunagaran1008",
        repoUrl: "https://github.com/karunagaran10"
      },
      {
        id: "win-frontend",
        title: "Responsive UI — Scholars' Minds",
        subtitle: "Frontend Web Dev Internship",
        match: "May 2025 – Jun 2025",
        isPlaceholder: false,
        badge: "INTERNSHIP WIN",
        tags: ["HTML5/CSS3", "JavaScript", "Bootstrap"],
        shortDesc: "Built mobile-friendly web pages and interactive UI components with client-side form validation.",
        description:
          "Completed a focused Frontend Web Development internship at Scholars' Minds, delivering responsive web interfaces, reusable Bootstrap layouts, and reliable JavaScript form validation.",
        tools: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Responsive Design"],
        results: [
          "Shipped mobile-friendly layouts tested across desktop and smartphone viewports",
          "Reduced invalid form submissions with instant client-side JS validation"
        ],
        role: "Frontend Web Developer Intern",
        image: responsiveImage,
        screenshots: [responsiveImage],
        liveUrl: "https://www.linkedin.com/in/karunagaran1008",
        repoUrl: "https://github.com/karunagaran10"
      },
      {
        id: "win-placeholder-client",
        title: "[Placeholder] Freelance Storefront",
        subtitle: "Replace With Client Case Study",
        match: "+42% Leads (Sample)",
        isPlaceholder: true,
        badge: "PLACEHOLDER WIN",
        tags: ["Django", "React", "Performance"],
        shortDesc: "Placeholder client case study — replace with a real freelance delivery and before/after metrics.",
        description:
          "[PLACEHOLDER CASE STUDY — REPLACE] Highlight a freelance win: the client's problem, your technical solution, and measurable ROI.",
        tools: ["React.js", "Python", "Django", "MySQL"],
        results: ["[REPLACE] Improved page load speed", "[REPLACE] Boosted inquiry conversions by X%"],
        role: "Freelance Full Stack Developer",
        image: makePosterSvg("Client Case Study", "Replace With Real Client ROI", "#E50914", "PLACEHOLDER WIN"),
        screenshots: [makePosterSvg("Before & After", "Replace with performance audit or UI", "#E50914", "CASE STUDY")],
        liveUrl: "#replace-live-url",
        repoUrl: "https://github.com/karunagaran10"
      }
    ],

    behindTheScenes: [
      {
        id: "bts-story",
        title: "Meet V Karunagaran",
        subtitle: "Story & Engineering Process",
        match: "Chennai, India",
        isPlaceholder: false,
        isPortrait: true,
        badge: "CREATOR BIO",
        tags: ["Python", "React", "Power BI"],
        shortDesc: "How I combine Python/Django backends, React frontends, and Power BI analytics to ship reliable software.",
        description:
          "Pursuing my Master of Computer Applications (MCA) at KKC Institute of PG Studies (Nov 2026 – Jun 2028) after graduating with a B.Sc in Computer Science (7.88/10 CGPA). I combine full-stack engineering with Power BI analytics to build apps that are both functional and measurable.",
        tools: ["Python", "Django", "React.js", "Node.js", "SQL", "Power BI"],
        results: [
          "Step 1: Map user roles, database schema & edge cases first",
          "Step 2: Build secure REST APIs with JWT & role-based permissions",
          "Step 3: Polish responsive, accessible UI & verify with real data"
        ],
        role: "Python Full Stack Developer",
        image: profileImage,
        screenshots: [],
        liveUrl: "https://www.linkedin.com/in/karunagaran1008",
        repoUrl: "https://github.com/karunagaran10"
      },
      {
        id: "bts-education",
        title: "Education & Credentials",
        subtitle: "MCA (Pursuing) • B.Sc CS (7.88)",
        match: "2023 – 2028",
        isPlaceholder: false,
        badge: "EDUCATION",
        tags: ["MCA", "B.Sc CS", "S.V. University"],
        shortDesc: "Academic foundation in OOP, Data Structures, Databases, and Full Stack Web Engineering.",
        description:
          "Master of Computer Applications (MCA), Full-time at KKC Institute of PG Studies, Puttur (Affiliated to S.V. University, Nov 2026 – Jun 2028). Bachelor of Science in Computer Science at Himaja Degree College (2023 – 2026, CGPA: 7.88/10).",
        tools: ["OOP", "Data Structures", "DBMS", "Web Technologies", "Tamil / English / Telugu"],
        results: [
          "MCA Full-time (2026–2028, Pursuing)",
          "B.Sc Computer Science — 7.88 / 10 CGPA (2023–2026)",
          "Multilingual communication: Tamil, English, Telugu"
        ],
        role: "Computer Science Graduate",
        image: educationImage,
        screenshots: [],
        liveUrl: "https://www.linkedin.com/in/karunagaran1008",
        repoUrl: "https://github.com/karunagaran10"
      },
      {
        id: "bts-certs",
        title: "Certifications & Simulations",
        subtitle: "Infosys • IBM • SLA • Forage",
        match: "6 Verified Certs",
        isPlaceholder: false,
        badge: "CERTIFIED",
        tags: ["Full Stack", "Angular", "AI & Security"],
        shortDesc: "Continuous upskilling across Full Stack, Angular, Power BI, AI Fundamentals, and Cybersecurity.",
        description:
          "Verified certifications spanning Full Stack Development and Angular (Infosys Springboard, Apr 2026), Front-End Development (SLA Institute, Oct 2026), Data Analytics using Power BI (Scholars' Minds, Apr 2026), AI Fundamentals (IBM SkillsBuild, Sep 2025), and Cybersecurity Analyst Job Simulation (Forage, Jan 2026).",
        tools: ["Infosys Springboard", "IBM SkillsBuild", "Forage", "SLA Institute", "Scholars' Minds"],
        results: [
          "Full Stack Certification & Angular — Infosys Springboard (Apr 2026)",
          "Data Analytics using Power BI — Scholars' Minds (Apr 2026)",
          "AI Fundamentals (IBM, Sep 2025) & Cybersecurity Simulation (Forage, Jan 2026)"
        ],
        role: "Lifelong Learner",
        image: certificationImage,
        screenshots: [],
        liveUrl: "https://www.linkedin.com/in/karunagaran1008",
        repoUrl: "https://github.com/karunagaran10"
      },
      {
        id: "bts-toolbox",
        title: "Daily Dev Toolbox",
        subtitle: "VS Code • PyCharm • Git • BI",
        match: "Production Ready",
        isPlaceholder: false,
        badge: "TOOLING",
        tags: ["VS Code", "PyCharm", "GitHub"],
        shortDesc: "My daily workstation setup for Python backend debugging, React UI craft, and SQL modeling.",
        description:
          "A streamlined cross-stack environment combining PyCharm for Python/Django debugging, VS Code for React/Node.js, Git/GitHub for version control, and Microsoft Power BI for data storytelling.",
        tools: ["VS Code", "PyCharm", "Git", "GitHub", "MySQL Workbench", "Power BI"],
        results: [
          "Consistent modular folder architecture & clean Git commits",
          "Fast local API testing and relational schema validation"
        ],
        role: "Engineering Setup",
        image: makePosterSvg("Daily Dev Toolbox", "VS Code • PyCharm • Git • Power BI", "#6E3AFF", "WORKFLOW"),
        screenshots: [],
        liveUrl: "https://github.com/karunagaran10",
        repoUrl: "https://github.com/karunagaran10"
      }
    ],

    reviews: [
      {
        stars: "★★★★★",
        outlet: "INTERNSHIP MENTOR [PLACEHOLDER]",
        quote:
          "“Karunagaran picked up our Power BI reporting workflows rapidly, turning messy datasets into crisp, reliable dashboards ahead of schedule.”",
        author: "[Replace: Mentor Name]",
        role: "Analytics Lead, Scholars' Minds"
      },
      {
        stars: "★★★★★",
        outlet: "TEAM LEAD [PLACEHOLDER]",
        quote:
          "“Clean HTML/CSS/JavaScript implementation with thoughtful attention to mobile responsiveness and form validation edge cases.”",
        author: "[Replace: Engineering Lead]",
        role: "Frontend Supervisor, Scholars' Minds"
      },
      {
        stars: "★★★★★",
        outlet: "PROJECT COLLABORATOR [PLACEHOLDER]",
        quote:
          "“Working with Karunagaran on full-stack APIs and role-based auth was effortless—structured code, fast debugging, zero friction.”",
        author: "[Replace: Peer / Client Name]",
        role: "Full Stack Collaborator"
      },
      {
        stars: "★★★★★",
        outlet: "CLIENT REVIEW [PLACEHOLDER]",
        quote:
          "“Translated our requirements into a clean, intuitive booking interface. Communication was clear from wireframe to final build.”",
        author: "[Replace: Client Name]",
        role: "Founder, Local Services Partner"
      }
    ]
  };

  /* ========================================================================
     SMALL SVG ICONS
     ======================================================================== */
  function PlayIcon({ size = 20 }) {
    return h(
      "svg",
      { width: size, height: size, viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true" },
      h("polygon", { points: "5,3 20,12 5,21" })
    );
  }

  function InfoIcon() {
    return h(
      "svg",
      {
        width: 20,
        height: 20,
        viewBox: "0 0 24 24",
        fill: "none",
        stroke: "currentColor",
        strokeWidth: "2.2",
        "aria-hidden": "true"
      },
      h("circle", { cx: 12, cy: 12, r: 10 }),
      h("line", { x1: 12, y1: 16, x2: 12, y2: 12 }),
      h("line", { x1: 12, y1: 8, x2: 12.01, y2: 8 })
    );
  }

  function MenuIcon() {
    return h(
      "svg",
      { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2 },
      h("line", { x1: 3, y1: 6, x2: 21, y2: 6 }),
      h("line", { x1: 3, y1: 12, x2: 21, y2: 12 }),
      h("line", { x1: 3, y1: 18, x2: 21, y2: 18 })
    );
  }

  /* ========================================================================
     REACT COMPONENTS
     ======================================================================== */

  function ProfileGate({ isOpen, canDismiss, onSelectProfile, onDismiss }) {
    const gateRef = useRef(null);

    useEffect(() => {
      if (!isOpen) return;
      const firstBtn = gateRef.current && gateRef.current.querySelector(".profile-card");
      if (firstBtn) firstBtn.focus();

      const onKey = (e) => {
        if (e.key === "Escape" && canDismiss) {
          onDismiss();
        }
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }, [isOpen, canDismiss, onDismiss]);

    const profiles = [
      { key: "recruiter", name: "Recruiter", hint: "Hiring & Tech Stack", bg: "#E50914" },
      { key: "client", name: "Client", hint: "Solutions & ROI", bg: "#0071EB" },
      { key: "collaborator", name: "Collaborator", hint: "Build & Ship Together", bg: "#E87C03" }
    ];

    return h(
      "section",
      {
        ref: gateRef,
        className: `profile-gate ${isOpen ? "" : "is-hidden"}`,
        "aria-label": "Visitor Profile Selection",
        role: "dialog",
        "aria-modal": "true",
        "aria-hidden": !isOpen
      },
      h("div", { className: "profile-gate-brand", "aria-hidden": "true" }, "KARUNAGARAN"),
      h("h1", { className: "profile-gate-title" }, "Who's watching?"),
      h(
        "p",
        { className: "profile-gate-subtitle" },
        "Select your profile to tailor the portfolio spotlight for what matters most to you."
      ),
      h(
        "div",
        { className: "profile-grid" },
        profiles.map((p) =>
          h(
            "button",
            {
              key: p.key,
              type: "button",
              className: "profile-card",
              onClick: () => onSelectProfile(p.key),
              tabIndex: isOpen ? 0 : -1
            },
            h(
              "div",
              { className: "profile-avatar" },
              h(
                "svg",
                { viewBox: "0 0 120 120", width: 132, height: 132, "aria-hidden": "true" },
                h("rect", { width: 120, height: 120, fill: p.bg }),
                h("circle", { cx: 42, cy: 48, r: 7, fill: "#FFFFFF" }),
                h("circle", { cx: 78, cy: 48, r: 7, fill: "#FFFFFF" }),
                h("path", {
                  d: "M36 74 Q60 91 84 74",
                  fill: "none",
                  stroke: "#FFFFFF",
                  strokeWidth: 6,
                  strokeLinecap: "round"
                })
              )
            ),
            h("span", { className: "profile-name" }, p.name),
            h("span", { className: "profile-role-hint" }, p.hint)
          )
        )
      )
    );
  }

  function Navbar({ activeProfileKey, onOpenGate }) {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeSection, setActiveSection] = useState("home");
    const profile = PORTFOLIO_DATA.profiles[activeProfileKey] || PORTFOLIO_DATA.profiles.recruiter;

    const navItems = [
      { id: "home", label: "Home", href: "#home" },
      { id: "projects", label: "Projects", href: "#projects" },
      { id: "skills", label: "Skills", href: "#skills" },
      { id: "experience", label: "Experience", href: "#experience" },
      { id: "contact", label: "Contact", href: "#contact" }
    ];

    useEffect(() => {
      const handleScroll = () => {
        setScrolled(window.scrollY > 36);

        const scrollPos = window.scrollY + 140;
        let current = "home";
        navItems.forEach((item) => {
          const el = document.getElementById(item.id);
          if (el && el.offsetTop <= scrollPos) {
            current = item.id;
          }
        });
        setActiveSection(current);
      };

      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return h(
      Fragment,
      null,
      h(
        "header",
        { className: `navbar ${scrolled ? "scrolled" : ""}` },
        h(
          "div",
          { className: "nav-left" },
          h("a", { href: "#home", className: "brand-logo", "aria-label": "V Karunagaran Home" }, "KARUNAGARAN"),
          h(
            "nav",
            { "aria-label": "Primary Navigation" },
            h(
              "ul",
              { className: "nav-links" },
              navItems.map((item) =>
                h(
                  "li",
                  { key: item.id },
                  h(
                    "a",
                    {
                      href: item.href,
                      className: activeSection === item.id ? "active" : ""
                    },
                    item.label
                  )
                )
              )
            )
          )
        ),
        h(
          "div",
          { className: "nav-right" },
          h(
            "button",
            {
              type: "button",
              className: "profile-switch-btn",
              onClick: onOpenGate,
              "aria-label": "Switch visitor profile",
              title: "Switch visitor profile"
            },
            h("img", {
              src: PORTFOLIO_DATA.owner.photo,
              alt: "V Karunagaran",
              className: "nav-avatar-thumb"
            }),
            h("span", {
              className: "profile-mini-dot",
              style: { backgroundColor: profile.color },
              "aria-hidden": "true"
            }),
            h("span", null, profile.label)
          ),
          h(
            "button",
            {
              type: "button",
              className: "mobile-menu-btn",
              "aria-label": "Toggle navigation menu",
              "aria-expanded": mobileOpen,
              onClick: () => setMobileOpen((prev) => !prev)
            },
            h(MenuIcon)
          )
        )
      ),
      h(
        "nav",
        { className: `mobile-drawer ${mobileOpen ? "open" : ""}`, "aria-label": "Mobile Navigation" },
        navItems.map((item) =>
          h(
            "a",
            {
              key: item.id,
              href: item.href,
              className: activeSection === item.id ? "active" : "",
              onClick: () => setMobileOpen(false)
            },
            item.label
          )
        )
      )
    );
  }

  function HeroBillboard({ activeProfileKey, onPlayShowreel, onMoreInfo }) {
    const profile = PORTFOLIO_DATA.profiles[activeProfileKey] || PORTFOLIO_DATA.profiles.recruiter;

    return h(
      "section",
      { id: "home", className: "hero", "aria-label": "Featured Introduction" },
      h(
        "div",
        { className: "hero-media" },
        h("img", {
          src: PORTFOLIO_DATA.owner.heroBackdrop,
          alt: "Atmospheric studio backdrop",
          loading: "eager"
        })
      ),
      h("div", { className: "hero-vignette", "aria-hidden": "true" }),
      h(
        "div",
        { className: "hero-inner" },
        h(
          "div",
          { key: activeProfileKey, className: "hero-content" },
          h(
            "div",
            { className: "hero-kicker" },
            h("span", { className: "hero-n-badge", "aria-hidden": "true" }, "K"),
            h("span", null, profile.kicker)
          ),
          h("h1", { className: "hero-title" }, PORTFOLIO_DATA.owner.name),
          h(
            "div",
            { className: "hero-meta" },
            h("span", { className: "meta-match" }, "98% Match"),
            h("span", null, "2026"),
            h("span", { className: "meta-badge" }, "Full Stack"),
            h("span", null, "Python • Django • React • Node.js")
          ),
          h("p", { className: "hero-pitch" }, profile.pitch),
          h(
            "div",
            { className: "hero-actions" },
            h(
              "button",
              { type: "button", className: "btn btn-white", onClick: onPlayShowreel },
              h(PlayIcon, { size: 20 }),
              "Play Showreel"
            ),
            h(
              "button",
              { type: "button", className: "btn btn-grey", onClick: onMoreInfo },
              h(InfoIcon),
              "More Info"
            )
          )
        ),
        h(
          "div",
          {
            className: "hero-portrait-card",
            onClick: onMoreInfo,
            role: "button",
            tabIndex: 0,
            "aria-label": "Open V Karunagaran profile details",
            onKeyDown: (e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onMoreInfo();
              }
            }
          },
          h("img", {
            src: PORTFOLIO_DATA.owner.photo,
            alt: "Portrait of V Karunagaran, Python Full Stack Developer",
            loading: "eager"
          }),
          h("div", { className: "hero-portrait-vignette", "aria-hidden": "true" }),
          h(
            "div",
            { className: "hero-portrait-caption" },
            h("span", { className: "hero-portrait-status" }, "Open to Opportunities"),
            h("span", { className: "hero-portrait-loc" }, "Chennai, India • MCA & B.Sc CS")
          )
        )
      )
    );
  }

  function CarouselRow({ id, title, subtitle, isMediaRow, children }) {
    const trackRef = useRef(null);

    const scrollByDir = (dir) => {
      const el = trackRef.current;
      if (!el) return;
      const distance = Math.max(el.clientWidth * 0.78, 280);
      el.scrollBy({ left: dir * distance, behavior: "smooth" });
    };

    return h(
      "section",
      { id: id, className: "carousel-section", "aria-label": title },
      h(
        "div",
        { className: "row-header" },
        h("h2", { className: "row-title" }, title),
        subtitle ? h("span", { className: "row-subtitle" }, subtitle) : null
      ),
      h(
        "div",
        { className: "carousel-wrapper" },
        h(
          "button",
          {
            type: "button",
            className: "carousel-arrow prev",
            "aria-label": `Scroll ${title} left`,
            onClick: () => scrollByDir(-1)
          },
          "\u276E"
        ),
        h(
          "div",
          {
            ref: trackRef,
            className: `row-track ${isMediaRow ? "media-row-track" : ""}`,
            role: "region",
            "aria-label": title
          },
          children
        ),
        h(
          "button",
          {
            type: "button",
            className: "carousel-arrow next",
            "aria-label": `Scroll ${title} right`,
            onClick: () => scrollByDir(1)
          },
          "\u276F"
        )
      )
    );
  }

  function MediaCard({ item, onSelect }) {
    return h(
      "article",
      {
        className: "media-card",
        tabIndex: 0,
        role: "button",
        "aria-label": `View details for ${item.title}`,
        onClick: () => onSelect(item),
        onKeyDown: (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(item);
          }
        }
      },
      h(
        "div",
        { className: "card-thumb" },
        h("img", {
          src: item.image,
          alt: `${item.title} preview thumbnail`,
          loading: "lazy",
          className: item.isPortrait ? "is-portrait-photo" : ""
        }),
        h("div", { className: "card-vignette", "aria-hidden": "true" }),
        item.badge
          ? h(
              "span",
              { className: `card-badge-corner ${item.isPlaceholder ? "is-placeholder" : ""}` },
              item.badge
            )
          : null
      ),
      typeof item.progress === "number"
        ? h(
            "div",
            { className: "progress-bar-wrap", "aria-label": `${item.progress}% complete` },
            h("div", { className: "progress-bar-fill", style: { width: `${item.progress}%` } })
          )
        : null,
      h(
        "div",
        { className: "card-base-title" },
        h("h3", null, item.title),
        h("span", { className: "card-base-sub" }, item.subtitle || "")
      ),
      h(
        "div",
        { className: "card-hover-panel" },
        h(
          "div",
          { className: "hover-tags" },
          (item.tags || []).map((tag) => h("span", { key: tag, className: "hover-tag" }, tag))
        ),
        h("p", { className: "hover-desc" }, item.shortDesc),
        h("span", { className: "hover-cta" }, h(PlayIcon, { size: 14 }), "View Project")
      )
    );
  }

  function Top10Card({ skill, onSelect }) {
    const skillModalItem = {
      title: `#${skill.rank} Skill: ${skill.name}`,
      match: "Core Competency",
      year: "2026",
      badge: skill.tag,
      role: "Top 10 Stack Highlight",
      description: skill.desc,
      tools: skill.tools,
      results: [
        "Applied across production-style full-stack projects and internships",
        `Ranked #${skill.rank} in V Karunagaran's primary development stack`
      ],
      image: makePosterSvg(skill.name, `Top 10 Stack • #${skill.rank} ${skill.tag}`, "#E50914", `TOP ${skill.rank}`),
      screenshots: [],
      liveUrl: "#projects",
      repoUrl: PORTFOLIO_DATA.owner.github
    };

    return h(
      "article",
      {
        className: `top10-card ${skill.rank >= 10 ? "is-double-digit" : ""}`,
        tabIndex: 0,
        role: "button",
        "aria-label": `Top ${skill.rank} Skill: ${skill.name}`,
        onClick: () => onSelect(skillModalItem),
        onKeyDown: (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onSelect(skillModalItem);
          }
        }
      },
      h("span", { className: "top10-rank", "aria-hidden": "true" }, skill.rank),
      h(
        "div",
        { className: "top10-poster" },
        h("span", { className: "top10-tag" }, `#${skill.rank} • ${skill.tag}`),
        h("h3", { className: "top10-name" }, skill.name),
        h("span", { className: "top10-sub" }, skill.sub)
      )
    );
  }

  function ReviewCard({ review }) {
    return h(
      "article",
      { className: "review-card" },
      h(
        "div",
        null,
        h(
          "div",
          { className: "review-top" },
          h("span", { className: "review-stars", "aria-label": "5 out of 5 stars" }, review.stars),
          h("span", { className: "review-badge" }, review.outlet)
        ),
        h("p", { className: "review-quote" }, review.quote)
      ),
      h(
        "div",
        { className: "review-author" },
        h("strong", null, review.author),
        h("span", null, review.role)
      )
    );
  }

  function DetailModal({ item, onClose }) {
    const [activeImg, setActiveImg] = useState(item ? item.image : "");
    const [placeholderNotice, setPlaceholderNotice] = useState(false);
    const closeBtnRef = useRef(null);

    useEffect(() => {
      if (item) {
        setActiveImg(item.image);
        setPlaceholderNotice(false);
        setTimeout(() => closeBtnRef.current && closeBtnRef.current.focus(), 20);
      }
    }, [item]);

    useEffect(() => {
      if (!item) return;
      const onKey = (e) => {
        if (e.key === "Escape") onClose();
      };
      document.addEventListener("keydown", onKey);
      return () => document.removeEventListener("keydown", onKey);
    }, [item, onClose]);

    if (!item) return null;

    const isPlaceholderLink = item.liveUrl && item.liveUrl.startsWith("#replace");
    const isExternalLive = item.liveUrl && (item.liveUrl.startsWith("http") || item.liveUrl.startsWith("mailto:"));

    return h(
      "div",
      {
        className: "modal-backdrop",
        role: "dialog",
        "aria-modal": "true",
        "aria-labelledby": "modal-title",
        onClick: (e) => {
          if (e.target === e.currentTarget) onClose();
        }
      },
      h(
        "div",
        { className: "modal-dialog" },
        h(
          "button",
          {
            ref: closeBtnRef,
            type: "button",
            className: "modal-close",
            "aria-label": "Close modal",
            onClick: onClose
          },
          "\u00D7"
        ),
        h(
          "div",
          { className: "modal-hero" },
          h("img", {
            src: activeImg,
            alt: `${item.title} preview image`,
            loading: "lazy",
            className: item.isPortrait ? "is-portrait-photo" : ""
          }),
          h("div", { className: "modal-hero-vignette", "aria-hidden": "true" }),
          h(
            "div",
            { className: "modal-hero-overlay" },
            h("h2", { id: "modal-title", className: "modal-hero-title" }, item.title),
            h(
              "div",
              { className: "modal-hero-actions" },
              item.liveUrl
                ? isPlaceholderLink
                  ? h(
                      "button",
                      {
                        type: "button",
                        className: "btn btn-white",
                        onClick: () => setPlaceholderNotice(true)
                      },
                      "\u25B6 Live Demo (Replace Link)"
                    )
                  : h(
                      "a",
                      {
                        href: item.liveUrl,
                        className: "btn btn-white",
                        target: isExternalLive ? "_blank" : undefined,
                        rel: isExternalLive ? "noopener noreferrer" : undefined,
                        onClick: !isExternalLive ? onClose : undefined
                      },
                      "\u25B6 Open Live / Link"
                    )
                : null,
              item.repoUrl
                ? h(
                    "a",
                    {
                      href: item.repoUrl,
                      target: "_blank",
                      rel: "noopener noreferrer",
                      className: "btn btn-grey"
                    },
                    "Source / Profile"
                  )
                : null
            ),
            placeholderNotice
              ? h(
                  "p",
                  { className: "modal-placeholder-notice" },
                  "Placeholder link: replace liveUrl for this project inside PORTFOLIO_DATA in app.js."
                )
              : null
          )
        ),
        h(
          "div",
          { className: "modal-body" },
          h(
            "div",
            null,
            h(
              "div",
              { className: "modal-meta-row" },
              h("span", { className: "meta-match" }, item.match || "Featured"),
              h("span", null, item.year || "2026"),
              item.badge ? h("span", { className: "meta-badge" }, item.badge) : null
            ),
            h("p", { className: "modal-desc" }, item.description),
            h("p", { className: "modal-section-label" }, "Key Results & Highlights"),
            h(
              "ul",
              { className: "modal-results-list" },
              (item.results || []).map((r, idx) => h("li", { key: idx }, r))
            )
          ),
          h(
            "div",
            null,
            h("p", { className: "modal-section-label" }, "Tech & Tools Used"),
            h(
              "div",
              { className: "modal-tools-wrap" },
              (item.tools || []).map((tool) => h("span", { key: tool, className: "modal-tool-pill" }, tool))
            ),
            h("p", { className: "modal-section-label" }, "Role / Category"),
            h("p", { className: "modal-role-text" }, item.role || "Full Stack Developer")
          ),
          item.screenshots && item.screenshots.length > 0
            ? h(
                "div",
                { className: "modal-screenshots" },
                h("p", { className: "modal-section-label" }, "Screenshots & Previews (Click to focus)"),
                h(
                  "div",
                  { className: "screenshots-grid" },
                  item.screenshots.map((src, idx) =>
                    h(
                      "button",
                      {
                        key: idx,
                        type: "button",
                        className: `screenshot-thumb ${activeImg === src ? "active" : ""}`,
                        onClick: () => setActiveImg(src)
                      },
                      h("img", { src: src, alt: `${item.title} screenshot ${idx + 1}`, loading: "lazy" })
                    )
                  )
                )
              )
            : null
        )
      )
    );
  }

  function ContactFooter({ onOpenGate, onOpenAbout }) {
    return h(
      Fragment,
      null,
      h(
        "section",
        { id: "contact", className: "contact-cta-section", "aria-labelledby": "cta-title" },
        h(
          "div",
          { className: "cta-text-group" },
          h("p", { className: "cta-eyebrow" }, "Season Finale? Just Getting Started"),
          h("h2", { id: "cta-title", className: "cta-heading" }, "Ready to start a new season? Let's talk."),
          h(
            "p",
            { className: "cta-sub" },
            "Open to Python Full Stack Developer roles, freelance web applications, and collaborative builds. Based in Chennai, India • Available globally."
          )
        ),
        h(
          "div",
          { className: "cta-buttons" },
          h(
            "a",
            {
              href: `mailto:${PORTFOLIO_DATA.owner.email}?subject=Let's%20Start%20a%20New%20Season`,
              className: "btn btn-red"
            },
            "Email Me"
          ),
          h(
            "a",
            {
              href: PORTFOLIO_DATA.owner.linkedin,
              target: "_blank",
              rel: "noopener noreferrer",
              className: "btn btn-grey"
            },
            "Connect on LinkedIn"
          )
        )
      ),
      h(
        "footer",
        { className: "netflix-footer" },
        h(
          "div",
          { className: "footer-socials", "aria-label": "Social Links" },
          h("a", { href: PORTFOLIO_DATA.owner.github, target: "_blank", rel: "noopener noreferrer" }, "GitHub"),
          h("a", { href: PORTFOLIO_DATA.owner.linkedin, target: "_blank", rel: "noopener noreferrer" }, "LinkedIn"),
          h("a", { href: `mailto:${PORTFOLIO_DATA.owner.email}` }, PORTFOLIO_DATA.owner.email),
          h("a", { href: `tel:${PORTFOLIO_DATA.owner.phone}` }, PORTFOLIO_DATA.owner.phone)
        ),
        h(
          "ul",
          { className: "footer-links-grid" },
          h("li", null, h("a", { href: "#home" }, "Home Billboard")),
          h("li", null, h("a", { href: "#projects" }, "Trending Projects")),
          h("li", null, h("a", { href: "#skills" }, "Top 10 Skills")),
          h("li", null, h("a", { href: "#experience" }, "Behind The Scenes")),
          h("li", null, h("a", { href: PORTFOLIO_DATA.owner.github, target: "_blank", rel: "noopener noreferrer" }, "Source Repositories")),
          h("li", null, h("a", { href: PORTFOLIO_DATA.owner.linkedin, target: "_blank", rel: "noopener noreferrer" }, "Career Profile")),
          h("li", null, h("a", { href: "#contact" }, "Hire Me")),
          h(
            "li",
            null,
            h(
              "a",
              {
                href: "#home",
                onClick: (e) => {
                  e.preventDefault();
                  onOpenGate();
                }
              },
              "Switch Viewer Profile"
            )
          )
        ),
        h(
          "button",
          { type: "button", className: "footer-badge-btn", onClick: onOpenAbout },
          "View Full Bio & Credentials"
        ),
        h(
          "p",
          { className: "footer-copy" },
          `\u00A9 ${new Date().getFullYear()} V Karunagaran \u2022 Built with React 18 (index.html + styles.css + app.js).`
        )
      )
    );
  }

  function App() {
    const [hasPickedOnce, setHasPickedOnce] = useState(() => {
      try {
        return Boolean(sessionStorage.getItem("karunaflix_profile"));
      } catch (_) {
        return false;
      }
    });

    const [gateOpen, setGateOpen] = useState(() => !hasPickedOnce);

    const [activeProfile, setActiveProfile] = useState(() => {
      try {
        return sessionStorage.getItem("karunaflix_profile") || "recruiter";
      } catch (_) {
        return "recruiter";
      }
    });

    const [modalItem, setModalItem] = useState(null);

    useEffect(() => {
      document.body.classList.toggle("gate-open", gateOpen);
      document.body.classList.toggle("modal-open", Boolean(modalItem));
    }, [gateOpen, modalItem]);

    const handleSelectProfile = (key) => {
      setActiveProfile(key);
      setHasPickedOnce(true);
      setGateOpen(false);
      try {
        sessionStorage.setItem("karunaflix_profile", key);
      } catch (_) {}
    };

    const openAboutModal = () => {
      setModalItem({
        title: "V Karunagaran — About & Resume",
        match: "98% Match",
        year: "2026",
        badge: "Chennai, India",
        isPortrait: true,
        role: "Python Full Stack Developer",
        description:
          "Entry-level Python Full Stack Developer with hands-on experience in Python, Django, React.js, Node.js, and MySQL. Built three full-stack projects with authentication, role-based access, and CRUD operations, and completed two internships in frontend development and data analytics (Power BI).",
        tools: ["Python", "JavaScript", "SQL", "Django", "React.js", "Node.js", "Express.js", "MySQL", "MongoDB", "Power BI"],
        results: [
          "MCA (Full-time, Pursuing 2026–2028) & B.Sc Computer Science (7.88/10 CGPA)",
          "Data Analytics Intern & Frontend Web Developer Intern at Scholars' Minds",
          "Certified in Full Stack, Angular, Power BI, AI Fundamentals & Cybersecurity"
        ],
        image: PORTFOLIO_DATA.owner.photo,
        screenshots: [],
        liveUrl: `mailto:${PORTFOLIO_DATA.owner.email}`,
        repoUrl: PORTFOLIO_DATA.owner.linkedin
      });
    };

    return h(
      Fragment,
      null,
      h(ProfileGate, {
        isOpen: gateOpen,
        canDismiss: hasPickedOnce,
        onSelectProfile: handleSelectProfile,
        onDismiss: () => setGateOpen(false)
      }),
      h(Navbar, {
        activeProfileKey: activeProfile,
        onOpenGate: () => setGateOpen(true)
      }),
      h(
        "main",
        { id: "main-content" },
        h(HeroBillboard, {
          activeProfileKey: activeProfile,
          onPlayShowreel: () => setModalItem(PORTFOLIO_DATA.owner.showreel),
          onMoreInfo: openAboutModal
        }),
        h(
          "div",
          { className: "main-rows" },
          h(
            CarouselRow,
            {
              id: "projects",
              title: "Trending Now",
              subtitle: "6 Featured Projects • Screenshots, previews & details",
              isMediaRow: true
            },
            PORTFOLIO_DATA.trendingProjects.map((project) =>
              h(MediaCard, { key: project.id, item: project, onSelect: setModalItem })
            )
          ),
          h(
            CarouselRow,
            {
              title: "Continue Watching",
              subtitle: "In-progress builds & upcoming releases",
              isMediaRow: true
            },
            PORTFOLIO_DATA.continueWatching.map((project) =>
              h(MediaCard, { key: project.id, item: project, onSelect: setModalItem })
            )
          ),
          h(
            CarouselRow,
            {
              id: "skills",
              title: "Top 10 Skills in My Stack",
              subtitle: "Ranked by project & internship usage"
            },
            PORTFOLIO_DATA.top10Skills.map((skill) =>
              h(Top10Card, { key: skill.rank, skill: skill, onSelect: setModalItem })
            )
          ),
          h(
            CarouselRow,
            {
              title: "Client Wins",
              subtitle: "Case studies, internship deliveries & measurable outcomes",
              isMediaRow: true
            },
            PORTFOLIO_DATA.clientWins.map((win) =>
              h(MediaCard, { key: win.id, item: win, onSelect: setModalItem })
            )
          ),
          h(
            CarouselRow,
            {
              id: "experience",
              title: "Behind The Scenes",
              subtitle: "Experience, education, certifications & engineering process",
              isMediaRow: true
            },
            PORTFOLIO_DATA.behindTheScenes.map((item) =>
              h(MediaCard, { key: item.id, item: item, onSelect: setModalItem })
            )
          ),
          h(
            CarouselRow,
            {
              title: "Critics' Reviews",
              subtitle: "Placeholder testimonials — replace with real mentor & client feedback"
            },
            PORTFOLIO_DATA.reviews.map((review, idx) => h(ReviewCard, { key: idx, review: review }))
          )
        ),
        h(ContactFooter, {
          onOpenGate: () => setGateOpen(true),
          onOpenAbout: openAboutModal
        })
      ),
      h(DetailModal, {
        item: modalItem,
        onClose: () => setModalItem(null)
      })
    );
  }

  createRoot(document.getElementById("root")).render(h(App));
})();
