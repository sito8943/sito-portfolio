/** English is the source of truth: every other language must match this shape. */
export const _pages = {
  routes: {
    home: "Home",
    features: "Features",
    about: "About me",
    skills: "Stack",
    projects: "Projects",
    contact: "Contact me",
  },
  notFound: {
    goHome: "Go Home",
    body: "Page not found",
  },
  home: {
    hero: {
      name: "Hi, I'm Sito",
      role: "Fullstack developer",
      text: "I design and build web and mobile products, from the first sketch to production.",
      viewWork: "View my work",
      viewCv: "View my CV",
      social: {
        github: "Github",
        instagram: "Instagram",
        twitter: "Twitter",
        linkedin: "LinkedIn",
      },
      meet: "You can find me at:",
    },
    about: {
      title: "About me",
      subtitle: "but my real name is Carlos Andrés Mora González",
      me: {
        title: "From ideas to code",
        text: "I love turning ideas into code 👨🏻‍💻",
        more: "and learning something new every day 📚",
        content: [
          {
            Type: "Title",
            Content: "Programming is one of my greatest passions",
          },
          {
            Type: "Text",
            Content:
              "I am the son of two Masters in Computer Science, so programming runs through my veins. I started writing my first lines of code when I entered university, studying Computer Science, during my entire study process I was developing desktop applications with Qt and C++.",
          },
          {
            Type: "Images",
            Content: [
              {
                Source: "qt-logo",
                Alt: "qt-logo",
              },
              {
                Source: "cpp-logo",
                Alt: "cpp-logo",
              },
            ],
          },
          {
            Type: "Text",
            Content:
              "Upon reaching the second year of my degree, a professor told me that it is possible to develop web pages and servers only with JavaScript, at that very moment I looked for courses to learn that language. I am currently a web page developer, using tools like ReactJs, NodeJs, JavaScript, MaterialUi, NextUi, Firebase, MongoDB",
          },
          {
            Type: "Images",
            Content: [
              {
                Source: "react-logo",
                Alt: "react-logo",
              },
              {
                Source: "node-logo",
                Alt: "node-logo",
              },
              {
                Source: "js-logo",
                Alt: "javascript-logo",
              },
              {
                Source: "mui-logo",
                Alt: "materialui-logo",
              },
              {
                Source: "nextui-logo",
                Alt: "nextui-logo",
              },
              {
                Source: "firebase-logo",
                Alt: "firebase-logo",
              },
              {
                Source: "mongodb-logo",
                Alt: "mongodb-logo",
              },
            ],
          },
        ],
      },
      freeTime: {
        title: "Beyond the code",
        text: "You'll find me enjoying music 🎶",
        more: "playing piano 🎹 or capturing moments 📸",
        content: [
          {
            type: "title",
            content: "Music and piano",
          },
          {
            type: "text",
            content:
              "I studied music at the Lauro Fuentes community school in Santiago de Cuba. I started studying piano for four years, with an electric keyboard I studied at home and it distracted me, then I had to change to percussion.",
          },
        ],
      },
      design: {
        title: "Always evolving",
        text: "Blending code with creativity 🎨",
        more: "through graphic design and UI/UX.",
      },
    },
    features: {
      title: "Core Competencies",
      cards: {
        uiUx: {
          title: "UI/UX Design",
          body: "Designing clear, intuitive interfaces around real user needs and smooth journeys.",
        },
        web: {
          title: "Web Development",
          body: "Building responsive, high-performance web experiences with modern frontend tools.",
        },
        mobile: {
          title: "Mobile Development",
          body: "Building mobile apps for Android and iOS with modern development tools.",
        },
      },
    },
    projects: {
      title: "Journey",
      lead: "Four stages: from building for others to building my own products.",
      stageLabel: "Stage {{number}}",
      visit: "Visit site",
      confidential: "Confidential",
      confidentialNote:
        "Custom software for clients, under confidentiality: I can tell what I did, but not show it.",
      privateAccess: "Private access",
      labels: {
        role: "Role",
        period: "Period",
        place: "Place",
        kind: "Project",
        status: "Status",
        contribution: "What I did",
        stack: "Stack",
      },
      universe: {
        name: "Sito Universe",
        tagline: "My products",
        about:
          "From idea to deploy: my own products, designed and built by me.",
        kind: "Personal projects",
        status: "In production",
        contribution: {
          summary: "My own products: I design, build, ship and maintain them.",
          points: {
            first: {
              title: "My own UI library",
              text: "@sito/ui, published on npm, is the shared base of about a dozen of my apps.",
            },
            second: {
              title: "Releases that hold",
              text: "3,705 changes shipped in the last year. 1 needed a quick recovery: fixed in a minute and out as a hotfix 30 minutes after I spotted it. 74% needed no fix in their first 30 days. Every version gets its branch, a changelog and CI before it goes out.",
            },
            third: {
              title: "Its own MCP server",
              text: "Sito Presentation Deck exposes an MCP server, so an AI agent like Claude or ChatGPT can build and edit a team's presentations.",
            },
          },
        },
        products: {
          sitoWallet: {
            title: "Sito Wallet",
            kind: "Personal finance",
            text: "Organise your money, save more and decide better, on web and mobile.",
          },
          sitoNotas: {
            title: "Sito Notas",
            kind: "Notes",
            text: "Quick, private notes that also work offline.",
          },
          sitoDeck: {
            title: "Sito Presentation Deck",
            kind: "Presentations",
            text: "Presentations your AI agent writes straight into your team's library.",
          },
          sitoFileBrowser: {
            title: "Sito File Browser",
            kind: "Desktop app",
            text: "A fast file browser for macOS, with tabs and remote folders. When I find a bug I fix it in about a minute and ship it as a hotfix.",
          },
        },
      },
      stages: {
        inmersoft: {
          name: "Inmersoft",
          tagline: "Transformación e Innovación",
          about:
            "Creative, sustainable tourism through technology, from Santiago de Cuba.",
          period: "Jun 2021 — Oct 2023",
          place: "Santiago de Cuba · Hybrid",
          contribution: {
            summary:
              "Built complete websites end to end, all written by hand, without AI: design, API, admin panel and deploy.",
            points: {
              first: {
                title: "8+ websites in production",
                text: "Each with its own REST API and admin panel, so every client runs their content on their own.",
              },
              second: {
                title: "Led 4 projects",
                text: "I planned sprints and split the work across the team.",
              },
              third: {
                title: "From design to server",
                text: "I designed the interfaces in Figma and deployed them to Google Cloud, VPS and Supabase.",
              },
            },
          },
        },
        aoshield: {
          name: "AOShield",
          tagline: "It's time for a sharp I.T. solution",
          about: "IT solutions for Canadian businesses, from Edmonton.",
          period: "Oct 2023 — Feb 2026",
          place: "Canada · Remote",
          contribution: {
            summary:
              "Remote fullstack developer for a Canadian team, contributing to several software projects. I wrote the code myself; I used ChatGPT only for documentation.",
            points: {
              first: {
                title: "Cross-project development",
                text: "I contributed to several projects, sprint planning and task management included.",
              },
              second: {
                title: "From Figma to production",
                text: "I designed the user experience and built it with React and TypeScript.",
              },
              third: {
                title: ".NET backend",
                text: "APIs in C# with Entity Framework and SQL Server, with the work run on Azure DevOps.",
              },
            },
          },
        },
        harbourSpace: {
          name: "Harbour.Space",
          tagline: "The State-of-the-Art Institute",
          about:
            "Technology, entrepreneurship and design in Barcelona and Bangkok.",
          period: "Sep 2025 — Present",
          place: "Barcelona · Internship",
          contribution: {
            summary:
              "I build and maintain Harbour.Space's platforms, from the public website to its internal tools.",
            points: {
              first: {
                title: "6 products in production",
                text: "The public website and the internal tools for staff and students: frontends, admin panels and backends.",
              },
              second: {
                title: "Fullstack across many repos",
                text: "Interfaces in React and TypeScript; backends in Laravel with Docker, PostgreSQL and MySQL.",
              },
              third: {
                title: "Fast with AI, easy to undo",
                text: "I build with Claude Code and Codex every day. Of 407 changes shipped, 3 needed a quick recovery, all within 32 minutes to 3 hours. 70% needed no fix in their first 30 days.",
              },
            },
          },
        },
      },
      products: {
        descubreTrinidad: {
          title: "Descubre Trinidad",
          kind: "Tourism website",
          text: "The guide to Trinidad de Cuba: experiences, routes, local flavour and its own app, in several languages.",
        },
        inmersoftWeb: {
          title: "Inmersoft",
          kind: "Landing page",
          text: "Inmersoft's own website: digital solutions for cities, museums and hotels.",
        },
        harbourSpaceWeb: {
          title: "Harbour.Space",
          kind: "University website",
          text: "Harbour.Space's public website: programmes, admissions and courses for students from all over the world.",
        },
        harbourSpaceInternal: {
          title: "Internal tools",
          kind: "Internal platforms",
          text: "Internal platforms for the team and the students. They're private, so here I can only tell, not show.",
        },
      },
    },
    skills: {
      title: "What I build with",
      experience: "years of experience",
      production: "products in production",
      hint: "Pick a stack to see its tools",
      stacks: {
        frontend: "Frontend",
        backend: "Backend",
        devops: "DevOps",
        mobile: "Mobile",
        design: "Design",
      },
    },
    contact: {
      title: "Let's talk",
      body: "My inbox is always open: proposals, questions or just to say hi.",
      write: "Email me",
      downloadCV: "Download CV",
      also: "Also on",
    },
  },
  footer: {
    SitoLib: "Documentation",
  },
};
