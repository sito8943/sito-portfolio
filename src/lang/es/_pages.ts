import type { Resources } from "../types";

export const _pages: Resources["_pages"] = {
  routes: {
    home: "Inicio",
    features: "¿Qué hago?",
    about: "Acerca de Mí",
    skills: "Stack",
    projects: "Proyectos",
    contact: "Contacto",
  },
  notFound: {
    goHome: "Ir al inicio",
    body: "No se encuentra la página",
  },
  home: {
    hero: {
      name: "Hola, soy Sito",
      role: "Desarrollador fullstack",
      text: "Diseño y construyo productos web y móviles, desde el primer boceto hasta producción.",
      viewWork: "Ver mis proyectos",
      viewCv: "Ver mi CV",
      social: {
        github: "Github",
        instagram: "Instagram",
        twitter: "Twitter",
        linkedin: "LinkedIn",
      },
      meet: "Puedes encontrarme en:",
    },
    about: {
      title: "Acerca de mí",
      subtitle: "pero mi nombre real es Carlos Andrés Mora González",
      me: {
        title: "De ideas a código",
        text: "Me encanta convertir ideas en código 👨🏻‍💻",
        more: "y aprender algo nuevo cada día 📚",
        content: [
          {
            Type: "Title",
            Content: "Programar es una de mayores pasiones",
          },
          {
            Type: "Text",
            Content:
              "Soy hijo de dos Masters en Ciencia de la Computación, así que la programación se mueve através de mis venas. Comencé a escribir mis primeras líneas de código al entrar en la universidad, estudiando Ciencia de la Computación, durante todo mi proceso de estudio estuve desarrollando aplicaciones de escritorio con Qt y C++.",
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
              "Al llegar a segundo año de la carrera un profesor me comentó que es posible el desarrollo de páginas web y servidores solo con JavaScript, en ese mismo instante busqué cursos para aprender dicho lenguaje. En la actualidad soy desarrollador de páginas web, usando herramientas como ReactJs, NodeJs, JavaScript, MaterialUi, NextUi, Firebase, MongoDB",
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
        title: "Más allá del código",
        text: "Me encontrarás disfrutando de la música 🎶",
        more: "tocando el piano 🎹 o capturando momentos 📸",
        content: [
          {
            type: "title",
            content: "La música y el piano",
          },
          {
            type: "text",
            content:
              "Estudié música en la escuela comunitaria Lauro Fuentes, en Santiago de Cuba. Comencé estudiando piano por cuatro años, con un teclado eléctrico estudiaba en casa y me distraía, después tuve que cambiar para percusión.",
          },
        ],
      },
      design: {
        title: "Siempre evolucionando",
        text: "Combino código y creatividad 🎨",
        more: "a través del diseño gráfico y UI/UX.",
      },
    },
    features: {
      title: "Competencias principales",
      cards: {
        uiUx: {
          title: "Diseño UI/UX",
          body: "Diseño interfaces claras e intuitivas, centradas en las necesidades de las personas.",
        },
        web: {
          title: "Desarrollo web",
          body: "Creo experiencias web adaptables y rápidas con herramientas modernas de frontend.",
        },
        mobile: {
          title: "Desarrollo móvil",
          body: "Desarrollo aplicaciones móviles para Android e iOS con herramientas modernas.",
        },
      },
    },
    projects: {
      title: "Trayectoria",
      lead: "Cuatro etapas: de construir para otros a construir mis propios productos.",
      stageLabel: "Etapa {{number}}",
      visit: "Visitar sitio",
      confidential: "Confidencial",
      confidentialNote:
        "Software a medida para clientes, bajo confidencialidad: puedo contar lo que hice, pero no enseñarlo.",
      privateAccess: "Acceso privado",
      labels: {
        role: "Rol",
        period: "Periodo",
        place: "Lugar",
        kind: "Proyecto",
        status: "Estado",
        contribution: "Mi aporte",
        stack: "Stack",
      },
      universe: {
        name: "Sito Universe",
        tagline: "Mis productos",
        about:
          "De la idea al despliegue: productos propios, diseñados y construidos por mí.",
        kind: "Proyectos personales",
        status: "En producción",
        contribution: {
          summary:
            "Mis propios productos: los diseño, los construyo, los publico y los mantengo.",
          points: {
            first: {
              title: "Mi propia librería de UI",
              text: "@sito/ui, publicada en npm, es la base común de una docena de mis apps.",
            },
            second: {
              title: "Releases que aguantan",
              text: "3705 cambios publicados en el último año. 1 necesitó una recuperación rápida: arreglado en un minuto y publicado como hotfix 30 minutos después de detectarlo. El 74% no necesitó ningún arreglo en sus primeros 30 días. Cada versión tiene su rama, su changelog y pasa CI antes de salir.",
            },
            third: {
              title: "Su propio servidor MCP",
              text: "Sito Presentation Deck expone un servidor MCP: un agente de IA como Claude o ChatGPT puede crear y editar las presentaciones de un equipo.",
            },
          },
        },
        products: {
          sitoWallet: {
            title: "Sito Wallet",
            kind: "Finanzas personales",
            text: "Organiza tu dinero, ahorra más y decide mejor, en web y en móvil.",
          },
          sitoNotas: {
            title: "Sito Notas",
            kind: "Notas",
            text: "Notas rápidas y privadas, también sin conexión.",
          },
          sitoDeck: {
            title: "Sito Presentation Deck",
            kind: "Presentaciones",
            text: "Presentaciones que tu agente de IA escribe directamente en la biblioteca de tu equipo.",
          },
          sitoFileBrowser: {
            title: "Sito File Browser",
            kind: "App de escritorio",
            text: "Un explorador de archivos rápido para macOS, con pestañas y carpetas remotas. Cuando encuentro un bug lo arreglo en un minuto y lo publico como hotfix.",
          },
        },
      },
      stages: {
        inmersoft: {
          name: "Inmersoft",
          tagline: "Transformación e Innovación",
          about:
            "Turismo creativo y sostenible con tecnología, desde Santiago de Cuba.",
          period: "Jun 2021 — Oct 2023",
          place: "Santiago de Cuba · Híbrido",
          contribution: {
            summary:
              "Construí webs completas de principio a fin, todo escrito a mano, sin IA: diseño, API, panel y despliegue.",
            points: {
              first: {
                title: "Más de 8 webs en producción",
                text: "Cada una con su API REST y su panel de administración, para que cada cliente gestione su contenido por su cuenta.",
              },
              second: {
                title: "Lideré 4 proyectos",
                text: "Planifiqué los sprints y repartí el trabajo del equipo.",
              },
              third: {
                title: "Del diseño al servidor",
                text: "Diseñé las interfaces en Figma y las desplegué en Google Cloud, VPS y Supabase.",
              },
            },
          },
        },
        aoshield: {
          name: "AOShield",
          tagline: "It's time for a sharp I.T. solution",
          about: "Soluciones de TI para empresas de Canadá, desde Edmonton.",
          period: "Oct 2023 — Feb 2026",
          place: "Canadá · Remoto",
          contribution: {
            summary:
              "Desarrollador fullstack en remoto para un equipo de Canadá, en varios proyectos de software. El código lo escribí yo; ChatGPT solo lo usé para la documentación.",
            points: {
              first: {
                title: "Desarrollo entre proyectos",
                text: "Contribuí a varios proyectos, también en la planificación de sprints y la gestión de tareas.",
              },
              second: {
                title: "De Figma a producción",
                text: "Diseñé la experiencia de usuario y la construí con React y TypeScript.",
              },
              third: {
                title: "Backend en .NET",
                text: "APIs en C# con Entity Framework y SQL Server, con el trabajo organizado en Azure DevOps.",
              },
            },
          },
        },
        harbourSpace: {
          name: "Harbour.Space",
          tagline: "The State-of-the-Art Institute",
          about: "Tecnología, emprendimiento y diseño en Barcelona y Bangkok.",
          period: "Sep 2025 — Actualidad",
          place: "Barcelona · Prácticas",
          contribution: {
            summary:
              "Construyo y mantengo las plataformas de Harbour.Space, de la web pública a sus herramientas internas.",
            points: {
              first: {
                title: "6 productos en producción",
                text: "La web pública y las herramientas internas para equipo y estudiantes: frontends, paneles y backends.",
              },
              second: {
                title: "Fullstack en muchos repos",
                text: "Interfaces en React y TypeScript; backends en Laravel con Docker, PostgreSQL y MySQL.",
              },
              third: {
                title: "Rápido con IA, fácil de deshacer",
                text: "Construyo con Claude Code y Codex a diario. De 407 cambios publicados, 3 necesitaron una recuperación rápida, todas en entre 32 minutos y 3 horas. El 70% no necesitó ningún arreglo en sus primeros 30 días.",
              },
            },
          },
        },
      },
      products: {
        descubreTrinidad: {
          title: "Descubre Trinidad",
          kind: "Web turística",
          text: "La guía de Trinidad de Cuba: experiencias, rutas, sabor local y su propia app, en varios idiomas.",
        },
        inmersoftWeb: {
          title: "Inmersoft",
          kind: "Landing page",
          text: "La web de la propia Inmersoft: soluciones digitales para ciudades, museos y hoteles.",
        },
        harbourSpaceWeb: {
          title: "Harbour.Space",
          kind: "Web institucional",
          text: "La web pública de Harbour.Space: programas, admisiones y cursos para estudiantes de todo el mundo.",
        },
        harbourSpaceInternal: {
          title: "Herramientas internas",
          kind: "Plataformas internas",
          text: "Plataformas internas para el equipo y los estudiantes. Son privadas, así que aquí solo puedo contarlas, no enseñarlas.",
        },
      },
    },
    skills: {
      title: "Con qué construyo",
      experience: "años de experiencia",
      production: "productos en producción",
      hint: "Elige un stack para ver sus herramientas",
      stacks: {
        frontend: "Frontend",
        backend: "Backend",
        devops: "DevOps",
        mobile: "Móvil",
        design: "Diseño",
      },
    },
    contact: {
      title: "Hablemos",
      body: "Mi bandeja siempre está abierta: propuestas, preguntas o solo para saludar.",
      write: "Escríbeme",
      downloadCV: "Descargar CV",
      also: "También en",
    },
  },
  footer: {
    SitoLib: "Documentación de ",
  },
};
