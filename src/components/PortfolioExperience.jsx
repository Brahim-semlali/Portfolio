import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  AiFillGithub,
  AiFillLinkedin,
  AiOutlineArrowDown,
  AiOutlineCode,
  AiOutlineDatabase,
  AiOutlineMail,
  AiOutlineMenu,
  AiOutlineMessage,
  AiOutlineSend,
  AiOutlineTool,
  AiOutlineClose,
  AiOutlineGlobal,
  AiOutlineCheckCircle,
} from "react-icons/ai";
import { BsBriefcase, BsCloud, BsCpu, BsTerminal } from "react-icons/bs";
import { FaChess, FaCreditCard, FaGraduationCap, FaKey, FaLink, FaReact, FaUserMd } from "react-icons/fa";
import { SiBootstrap, SiDocker, SiFastapi, SiJira, SiPostgresql, SiPostman, SiPython, SiPytorch, SiReact, SiSpringboot, SiSpringsecurity } from "react-icons/si";
import s7afitImage from "../Assets/Projects/s7afit.jpg";
import roadDamageImage from "../Assets/Projects/road-damage.jpg";
import JavaLogo from "../Assets/TechIcons/Java.svg";
import JavascriptLogo from "../Assets/TechIcons/Javascript.svg";
import PythonLogo from "../Assets/TechIcons/Python.svg";
import CppLogo from "../Assets/TechIcons/C++.svg";
import TypescriptLogo from "../Assets/TechIcons/Typescript.svg";
import SqlLogo from "../Assets/TechIcons/SQL.svg";
import VsCodeLogo from "../Assets/TechIcons/vscode.svg";
import IntellijLogo from "../Assets/TechIcons/intellij-idea.svg";
import mysqlCertificate from "../Assets/Mysql.png";
import researchCertificate from "../Assets/research.png";
import experienceData, { localizeExperience } from "./Experiences/experienceData";
import Github from "./About/Github";
import Leetcode from "./About/Leetcode";
import certifications from "../data/certifications";
import { PROJECT_OVERRIDES, localizedText } from "../data/projectPriority";
import { defaultPortfolioData, getPortfolioData, subscribeToPortfolioData } from "../data/portfolioStore";
import { backgrounds, sectionToIndex } from "./AnimatedHeroBackground";
import { ICONS as techIconDefinitions } from "./Projects/TechLogos";
import { useLanguage } from "../i18n/LanguageContext";
import { AutoProgress, useAutoAdvance } from "./AutoAdvance";
import "./PortfolioExperience.css";
import "./PortfolioRefinements.css";

const expertise = [
  { number: "01", icon: <FaReact />, title: "Développement Full Stack", description: "Applications web fiables, de l'interface utilisateur jusqu'à l'API.", tags: "React · Spring Boot · Django REST", tools: [[SiReact, "#61DAFB"], [SiSpringboot, "#6DB33F"], [FaLink, "#45E0D0"]] },
  { number: "02", icon: <AiOutlineDatabase />, title: "Bases de données", description: "Conception, gestion et exploitation de bases de données adaptées aux besoins métier.", tags: "PostgreSQL · MySQL · SQL · Conception", tools: [[SiPostgresql, "#4169E1"]] },
  { number: "03", icon: <AiOutlineCode />, title: "Interfaces & Frontend", description: "Interfaces modernes, responsives et accessibles pour des expériences claires.", tags: "JavaScript · TypeScript · React · Bootstrap", tools: [[SiReact, "#61DAFB"], [SiBootstrap, "#7952B3"]] },
  { number: "04", icon: <BsCpu />, title: "Data & Intelligence artificielle", description: "Modèles de machine learning et deep learning, API LLM, de la préparation des données au déploiement.", tags: "Python · PyTorch · FastAPI · LangChain", tools: [[SiPython, "#3776AB"], [SiPytorch, "#EE4C2C"], [SiFastapi, "#009688"]] },
  { number: "05", icon: <BsCloud />, title: "Architecture & DevOps", description: "Conception logicielle, sécurité, automatisation et livraison de solutions fiables.", tags: "Docker · Postman · Jira · UML", tools: [[SiDocker, "#2496ED"], [SiPostman, "#FF6C37"], [SiJira, "#2684FF"]] },
];

const techGroups = defaultPortfolioData.skills.groups;

// Vraie capture quand elle existe, sinon une couverture avec l'icône du projet.
const projectCovers = {
  Calorie_Mate_App_FrontEnd: { image: s7afitImage },
  "road-damage-tl": { image: roadDamageImage },
  "Vactis-Backend": { icon: FaUserMd },
  "life-cycle-token": { icon: FaCreditCard },
  Learn_Strategies: { icon: FaChess },
  Gestion_stage_pfe_BackEnd: { icon: FaGraduationCap },
};

const techLogos = {
  Java: JavaLogo,
  JavaScript: JavascriptLogo,
  Python: PythonLogo,
  "C / C++": CppLogo,
  TypeScript: TypescriptLogo,
  SQL: SqlLogo,
  "React.js": techIconDefinitions["React.js"],
  "Django REST": techIconDefinitions["Django REST Framework"],
  "Spring Boot": techIconDefinitions["Spring Boot"],
  FastAPI: techIconDefinitions.FastAPI,
  Bootstrap: techIconDefinitions.Bootstrap,
  PostgreSQL: techIconDefinitions.PostgreSQL,
  MySQL: techIconDefinitions.MySQL,
  MongoDB: techIconDefinitions.MongoDB,
  PostGIS: techIconDefinitions.PostGIS,
  "Machine Learning": techIconDefinitions.Python,
  "Deep Learning": { icon: SiPytorch, color: "#EE4C2C" },
  LangChain: techIconDefinitions.LangChain,
  "RAG / LLM API": { icon: BsCpu, color: "#80D8A5" },
  Pandas: techIconDefinitions.Python,
  Docker: techIconDefinitions.Docker,
  "Git / GitHub": techIconDefinitions.GitHub,
  "CI/CD": techIconDefinitions.Git,
  Postman: techIconDefinitions.Postman,
  "REST API": techIconDefinitions["API REST"],
  "VS Code": VsCodeLogo,
  "IntelliJ IDEA": IntellijLogo,
  JWT: techIconDefinitions.JWT,
  Swagger: techIconDefinitions.Swagger,
  Jira: { icon: SiJira, color: "#2684FF" },
  OAuth: { icon: FaKey, color: "#3C79A5" },
  "Spring Security": { icon: SiSpringsecurity, color: "#6DB33F" },
  "UML / Merise": { icon: AiOutlineTool, color: "#F2B233" },
};

const certificateImages = {
  "mysql-coursera": mysqlCertificate,
  "research-qmul": researchCertificate,
};

function TechnologyLogo({ tech, customLogos }) {
  if (customLogos?.[tech]) return <img src={customLogos[tech]} alt={`${tech} logo`} />;
  const logo = techLogos[tech];
  const Logo = logo?.icon;
  if (typeof logo === "string") return <img src={logo} alt={`${tech} logo`} />;
  if (Logo) return <Logo style={{ color: logo.color }} aria-label={`${tech} logo`} />;
  return tech.slice(0, 2).toUpperCase();
}

function TechnologyPanel({ activeTech, setActiveTech, lang, techGroupLabels, description, customLogos }) {
  const groups = Object.keys(techGroups);
  const auto = useAutoAdvance(() => setActiveTech(groups[(groups.indexOf(activeTech) + 1) % groups.length]));
  return (
    <section className="combined-tech-section page-section">
      <div className="combined-tech-panel">
        <div className="combined-tech-heading">
          <div>
            <span className="section-label">{lang === "en" ? "TECH STACK" : "STACK TECHNIQUE"}</span>
            <h2 className="display-title">{lang === "en" ? <>Core technologies &amp; <br /><em>engineering stack</em></> : <>Technologies clés &amp; <br /><em>stack d&apos;ingénierie</em></>}</h2>
          </div>
          <p>{description}</p>
        </div>
        <div ref={auto.ref}>
          <div className="tech-tabs">{groups.map((group, index) => <button className={activeTech === group ? "active" : ""} key={group} onClick={() => { auto.stop(); setActiveTech(group); }}><span>0{index + 1}</span>{techGroupLabels[group] || group}{activeTech === group && <AutoProgress auto={auto} />}</button>)}</div>
          <div className="tech-grid" key={activeTech}>{techGroups[activeTech].map((tech, index) => <article className="tech-card" key={tech} style={{ "--card-index": index }}><div className="tech-symbol"><TechnologyLogo tech={tech} customLogos={customLogos} /></div><h3>{tech}</h3><p>{techGroupLabels[activeTech] || activeTech}</p><span>0{index + 1}</span></article>)}</div>
        </div>
      </div>
    </section>
  );
}

function CertificationList({ lang }) {
  const [active, setActive] = useState(0);
  const auto = useAutoAdvance(() => {
    const next = (active + 1) % certifications.length;
    const grid = auto.ref.current;
    const card = grid?.children[next];
    // Défilement horizontal seulement : la page elle-même ne bouge pas.
    if (card) grid.scrollTo({ left: card.offsetLeft - grid.children[0].offsetLeft, behavior: "smooth" });
    setActive(next);
  });
  return (
    <div className="cert-grid" ref={auto.ref} onPointerDown={auto.stop}>
      {certifications.map((cert, index) => (
        <article className={`cert-card ${!auto.stopped && active === index ? "is-active" : ""}`} key={cert.id}>
          <div className="cert-image-wrap">{certificateImages[cert.id] ? <img src={certificateImages[cert.id]} alt={`${cert.title} certificate`} /> : <div className="cert-image-fallback"><AiOutlineCheckCircle /></div>}<span className="card-number">0{index + 1}</span></div>
          <div className="cert-content"><p className="orange-label">{cert.issuer}</p><h3>{cert.title}</h3><p>{cert.year} · {localizedText(cert.description, lang)}</p><div className="tag-list">{localizedText(cert.skills, lang).map((skill) => <span key={skill}>{skill}</span>)}</div><a href={cert.verifyUrl} target="_blank" rel="noreferrer">{lang === "en" ? "VERIFY CREDENTIAL" : "VÉRIFIER LE CERTIFICAT"} <AiOutlineArrowDown /></a></div>
          {active === index && <AutoProgress auto={auto} />}
        </article>
      ))}
    </div>
  );
}

function ExpertiseTechnologyPanel({ localizedExpertise, expertise, activeTech, setActiveTech, lang, techGroupLabels, description, title, copy, customLogos }) {
  return (
    <section id="expertise" className="combined-expertise-section page-section">
      <div className="section-label"><span>{lang === "en" ? "WHAT I DO" : "CE QUE JE FAIS"}</span><i /></div>
      <h2 className="display-title">{title}</h2>
      <p className="muted-copy">{copy}</p>
      <div className="expertise-grid">{localizedExpertise.map((item, index) => <article className="expertise-card" key={item.title}><div className="card-top"><span className="card-icon">{expertise[index].icon}</span><b>0{index + 1}</b></div><h3>{item.title}</h3><p>{item.description}</p><div className="expertise-tools">{expertise[index].tools.map(([ToolIcon, color], toolIndex) => <ToolIcon key={`${item.title}-${toolIndex}`} style={{ color }} title={item.tags.split(" · ")[toolIndex]} />)}</div><div className="card-tags">{item.tags.split(" · ").map((tag) => <span key={tag}>{tag}</span>)}</div></article>)}</div>
      <TechnologyPanel activeTech={activeTech} setActiveTech={setActiveTech} lang={lang} techGroupLabels={techGroupLabels} description={description} customLogos={customLogos} />
    </section>
  );
}

function PortfolioExperience({ activeIndex = 0, setActiveIndex, selectPortrait }) {
  const { lang, setLang, t } = useLanguage();
  const [portfolioData, setPortfolioData] = useState(getPortfolioData);
  const terminalHelp = lang === "en"
    ? "Available commands:\n\n  whoami        - View user identity\n  role          - View engineering specialization\n  expertise     - View core technical domains\n  status        - View system status\n  home          - Navigate to Home\n  about         - Navigate to About section\n  education     - Navigate to Education section\n  experience    - Navigate to Experience section\n  projects      - Navigate to Projects section\n  certifications - Navigate to Certifications\n  clear         - Clear terminal screen"
    : "Commandes disponibles :\n\n  whoami        - Voir l'identité utilisateur\n  role          - Voir la spécialisation\n  expertise     - Voir les domaines techniques\n  status        - Voir l'état du système\n  home          - Aller à l'accueil\n  about         - Ouvrir la section À propos\n  education     - Ouvrir la section Formation\n  experience    - Ouvrir la section Expérience\n  projects      - Ouvrir la section Projets\n  certifications - Ouvrir les certifications\n  clear         - Effacer l'écran du terminal";
  const content = lang === "en" ? {
    activityNav: "Days I Code",
    heroEyebrow: "HELLO, I AM",
    heroRole: "M2 Information Systems Engineering",
    heroDescription: "I build complete web applications with Spring Boot, FastAPI and React, and integrate machine learning models and LLM APIs into them.",
    viewProjects: "VIEW MY PROJECTS",
    downloadCv: "DOWNLOAD CV",
    quote: <>Rigorous, autonomous<br />and solution-oriented.</>,
    quoteCopy: "Looking for a 6-month final-year internship (PFE) starting February 2027.",
    scroll: "SCROLL TO EXPLORE",
    aboutTag: "ABOUT",
    aboutTitle: <>Develop with method, <br /><em>learn with curiosity.</em></>,
    expertiseTag: "WHAT I DO",
    expertiseTitle: "Skills & Technologies",
    expertiseCopy: "Solutions built around technology and business needs.",
    educationTag: "EDUCATION",
    dossierTag: "TECHNICAL DOSSIER",
    dossierTitle: <>Core Technologies &amp; <br /><em>Engineering Stack</em></>,
    dossierCopy: "Mastering modern frameworks, languages, and tools to build robust, scalable applications.",
    experienceTag: "EXPERIENCE",
    experienceTitle: <>My internships and <br /><em>professional experience.</em></>,
    projectsTag: "MY PROJECTS",
    projectsTitle: "Featured Projects",
    projectsCopy: "A selection of my professional, personal and academic projects.",
    certificationsTag: "CERTIFICATIONS",
    certificationsTitle: <>Verified knowledge, <br /><em>ready to ship.</em></>,
  } : {
    activityNav: "Mes journées de Code",
    heroEyebrow: "BONJOUR, JE SUIS",
    heroRole: "M2 Ingénierie des Systèmes d'Information",
    heroDescription: "Je développe des applications web complètes avec Spring Boot, FastAPI et React, et j'y intègre des modèles de machine learning et des API LLM.",
    viewProjects: "VOIR MES PROJETS",
    downloadCv: "TÉLÉCHARGER LE CV",
    quote: <>Rigoureux, autonome<br />et orienté résolution.</>,
    quoteCopy: "À la recherche d'un stage PFE de 6 mois à partir de février 2027.",
    scroll: "DÉFILER POUR DÉCOUVRIR",
    aboutTag: "À PROPOS",
    aboutTitle: <>Développer avec méthode, <br /><em>apprendre avec curiosité.</em></>,
    expertiseTag: "CE QUE JE FAIS",
    expertiseTitle: "Compétences & Technologies",
    expertiseCopy: "Des solutions construites autour de la technique et des besoins métier.",
    educationTag: "FORMATION",
    dossierTag: "DOSSIER TECHNIQUE",
    dossierTitle: <>Technologies clés &amp; <br /><em>stack d&apos;ingénierie</em></>,
    dossierCopy: "Maîtrise de frameworks, langages et outils modernes pour construire des applications robustes et évolutives.",
    experienceTag: "EXPÉRIENCE",
    experienceTitle: <>Mes stages et <br /><em>expériences professionnelles.</em></>,
    projectsTag: "MES PROJETS",
    projectsTitle: "Projets présentés",
    projectsCopy: "Une sélection de mes projets professionnels, personnels et académiques.",
    certificationsTag: "CERTIFICATIONS",
    certificationsTitle: <>Connaissances validées, <br /><em>prêtes à être mises en œuvre.</em></>,
  };
  const aboutCopy = lang === "en" ? [
    "Hello! I am Brahim Semlali, based in Marrakech, Morocco. I am a Full Stack & AI developer and an M2 Information Systems Engineering student at the Faculty of Sciences Semlalia.",
    "Over three internships I have built complete applications with Java Spring Boot, Python (FastAPI, Django) and React.js. I also integrate AI solutions based on machine learning, reinforcement learning and LLMs, from data preparation to deployment.",
    "Rigorous, autonomous and solution-oriented, I am looking for a 6-month final-year internship (PFE) starting February 2027.",
  ] : [
    "Bonjour ! Je suis Brahim Semlali, basé à Marrakech, Maroc. Je suis développeur Full Stack & IA et étudiant en M2 Ingénierie des Systèmes d'Information à la Faculté des Sciences Semlalia.",
    "Au cours de trois stages, j'ai développé des applications complètes avec Java Spring Boot, Python (FastAPI, Django) et React.js. J'intègre aussi des solutions d'IA basées sur le machine learning, l'apprentissage par renforcement et les LLM, de la préparation des données au déploiement.",
    "Rigoureux, autonome et orienté résolution de problèmes, je suis à la recherche d'un stage PFE de 6 mois à partir de février 2027.",
  ];
  const localizedExpertise = lang === "en" ? [
    { title: "Full Stack Development", description: "Reliable applications from user interface to API.", tags: "React · Spring Boot · Django" },
    { title: "Databases", description: "Designing, managing and using databases for business needs.", tags: "PostgreSQL · MySQL · SQL" },
    { title: "Web Development", description: "Modern, responsive and accessible interfaces.", tags: "JavaScript · TypeScript · React" },
    { title: "AI & Machine Learning", description: "Machine learning and deep learning models, LLM APIs, from data preparation to deployment.", tags: "Python · PyTorch · FastAPI · LangChain" },
    { title: "Tools & DevOps", description: "Containerization, automation and delivery best practices.", tags: "Docker · Postman · Jira" },
  ] : expertise;
  const otherProjectsCard = {
    image: null,
    title: lang === "en" ? "Other projects" : "Autres projets",
    description: lang === "en" ? "Explore all my public repositories on GitHub." : "Découvrez tous mes dépôts publics sur GitHub.",
    tags: ["GitHub", lang === "en" ? "All repositories" : "Tous les dépôts"],
    link: "https://github.com/Brahim-semlali?tab=repositories",
    isOtherProjects: true,
  };
  const techGroupLabels = lang === "en" ? {} : { Languages: "Langages", Frameworks: "Frameworks", Databases: "Bases de données", "Data & AI": "Data & IA", DevOps: "DevOps", "Tech & Other": "Tech & autres" };
  const navItems = [
    ["about", t("nav.about")], ["education", lang === "en" ? "Education" : "Formation"], ["expertise", lang === "en" ? "Skills" : "Compétences"], ["experience", t("nav.experience")], ["projects", t("nav.projects")], ["github", content.activityNav], ["certifications", t("nav.certifications")],
  ];
  const [activeTech, setActiveTech] = useState(Object.keys(techGroups)[0]);
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const terminalBodyRef = useRef(null);
  const [terminalLines, setTerminalLines] = useState([
    ["whoami", "brahim_semlali"], ["role", lang === "en" ? "Full Stack & AI Developer" : "Développeur Full Stack & IA"], ["expertise", "React.js\nSpring Boot\nDjango REST\nPostgreSQL\nIA & Machine Learning"], ["status", lang === "en" ? "PFE INTERNSHIP - FROM FEBRUARY 2027" : "STAGE PFE - DISPONIBLE DÈS FÉVRIER 2027"],
  ]);

  useEffect(() => {
    return subscribeToPortfolioData(setPortfolioData);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.find((entry) => entry.isIntersecting);
      if (visible) setActiveSection(visible.target.id);
    }, { rootMargin: "-45% 0px -54% 0px" });
    document.querySelectorAll("main section[id]").forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (terminalOpen && terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [terminalLines, terminalOpen]);

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    setActiveIndex(sectionToIndex(id));
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const terminalCommands = useMemo(() => lang === "en" ? ({
    home: "Returning home...", about: "Opening profile...", education: "Opening education...", dossier: "Opening technical skills...", expertise: "Opening skills and technologies...", experience: "Loading experience...", projects: "Opening GitHub projects...", certifications: "Opening certifications...", clear: "__clear__", help: terminalHelp,
  }) : ({
    home: "Retour à l'accueil...", about: "Ouverture du profil...", education: "Ouverture de la formation...", dossier: "Ouverture des compétences techniques...", expertise: "Ouverture des compétences et technologies...", experience: "Chargement des expériences...", projects: "Ouverture des projets GitHub...", certifications: "Ouverture des certifications...", clear: "__clear__", help: terminalHelp,
  }), [lang, terminalHelp]);
  const runCommand = (event) => {
    if (event.key !== "Enter") return;
    const command = event.currentTarget.value.trim().toLowerCase();
    const response = terminalCommands[command] || `command not found: ${command}`;
    if (response === "__clear__") setTerminalLines([]);
    else {
      setTerminalLines((lines) => [...lines, [`$ ${command}`, response]]);
      if (terminalCommands[command] && command !== "help") { setTerminalOpen(false); scrollTo(command === "dossier" ? "expertise" : command); }
    }
    event.currentTarget.value = "";
  };
  const displayProjects = portfolioData.projects.featuredRepositories.map((name) => {
    const override = { ...(PROJECT_OVERRIDES[name] || {}), ...(portfolioData.projects.overrides?.[name] || {}) };
    const githubLink = `https://github.com/${portfolioData.projects.githubUser}/${name}`;
    const demoUrl = override.demoUrl || override.demoLink;
    const tags = override.stack || [];
    return {
      image: override.imageUrl || override.logoUrl || projectCovers[name]?.image || null,
      CoverIcon: projectCovers[name]?.icon,
      videoUrl: override.videoUrl,
      demoUrl,
      title: localizedText(override.title, lang, name.replace(/[_-]/g, " ")),
      description: localizedText(override.description, lang, lang === "en" ? "Project available on my GitHub profile." : "Projet disponible sur mon profil GitHub."),
      tags: Array.isArray(tags) ? tags : String(tags).split(",").map((tag) => tag.trim()).filter(Boolean),
      link: demoUrl || githubLink,
      githubLink,
    };
  });
  const customProjects = (portfolioData.projects.custom || []).map((project) => ({
    ...project,
    image: project.imageUrl || project.logoUrl || null,
    videoUrl: project.videoUrl,
    tags: Array.isArray(project.tags) ? project.tags : String(project.tags || "").split(",").map((tag) => tag.trim()).filter(Boolean),
    link: project.demoUrl || project.repoUrl || "#",
    githubLink: project.repoUrl,
  }));
  const visibleProjects = [...displayProjects, ...customProjects, otherProjectsCard];

  return (
    <div className="portfolio-shell">
      <header className="portfolio-header">
        <button className="brand-mark" onClick={() => scrollTo("home")} aria-label={t("nav.home")}><span>BS</span><small>BRAHIM<br />SEMLALI</small></button>
        <button className="mobile-menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label={mobileMenuOpen ? "Close menu" : "Open menu"} aria-expanded={mobileMenuOpen}><AiOutlineMenu /></button>
        <nav className={`main-nav ${mobileMenuOpen ? "open" : ""}`} aria-label={t("nav.pageNavigation")}>
          {navItems.map(([id, label]) => <button key={id} className={activeSection === id ? "active" : ""} onClick={() => scrollTo(id)}>{label}</button>)}
          <button className="nav-contact" onClick={() => scrollTo("contact")}>Contact</button>
        </nav>
        <button className="header-cta" onClick={() => scrollTo("contact")}>{lang === "en" ? "CONTACT ME" : "ME CONTACTER"} <AiOutlineArrowDown /></button>
      </header>
      <div className="side-tools">
        <button aria-label="Change language" onClick={() => setLang(lang === "fr" ? "en" : "fr")}><AiOutlineGlobal /><span className="language-toggle-label">{lang.toUpperCase()}</span></button>
      </div>
      <button className="terminal-launcher" onClick={() => setTerminalOpen(true)} aria-label="Open system directory"><BsTerminal /></button>
      <button className="chat-launcher" onClick={() => setChatOpen(!chatOpen)} aria-label="Open assistant"><AiOutlineMessage /></button>
      <nav className={`portrait-navigation ${activeSection === "home" ? "" : "is-hidden"}`} aria-hidden={activeSection !== "home"} aria-label="Navigation des portraits">
        <span className="portrait-navigation-label">PORTRAITS</span>
        <div className="portrait-navigation-controls">
          {backgrounds.map((image, index) => (
            <button
              className={index === activeIndex ? "active" : ""}
              key={image.id}
              tabIndex={activeSection === "home" ? 0 : -1}
              onClick={() => selectPortrait(index)}
              aria-label={`Afficher le portrait ${index + 1}`}
              aria-current={index === activeIndex ? "true" : undefined}
            >
              <span>0{index + 1}</span>
            </button>
          ))}
        </div>
      </nav>
      {chatOpen && <div className="chat-bubble"><span>ASSISTANT / ONLINE</span><strong>{activeSection === "experience" ? (lang === "en" ? "Here is where I worked." : "Voici où j'ai travaillé.") : (lang === "en" ? "Want to see what I can build?" : "Envie de voir ce que je sais construire ?")}</strong><button onClick={() => { setChatOpen(false); scrollTo(activeSection === "experience" ? "experience" : "projects"); }}>{lang === "en" ? "Explore" : "Découvrir"} <AiOutlineArrowDown /></button></div>}

      <main>
        <section id="home" className="hero-section page-section">
          <div className="hero-copy reveal"><p className="availability"><i />{lang === "en" ? "Open to a PFE internship · February 2027" : "Disponible pour un stage PFE · Février 2027"}</p><p className="eyebrow">{content.heroEyebrow} <i /></p><h1><span>BRAHIM</span><br />SEMLALI</h1><h2>{lang === "en" ? "Full Stack & AI Developer" : "Développeur Full Stack & IA"}</h2><p className="hero-role">{content.heroRole}</p><p className="hero-description">{content.heroDescription}</p><div className="hero-actions"><button className="primary-button" onClick={() => scrollTo("projects")}>{content.viewProjects} <AiOutlineArrowDown /></button><a href="/Brahim_Semlali_CV.pdf" className="text-button" download="Brahim_Semlali_CV.pdf">{content.downloadCv} <AiOutlineArrowDown /></a></div><div className="social-row"><a href="https://www.linkedin.com/in/brahim-semlali-891742351/" aria-label="LinkedIn"><AiFillLinkedin /></a><a href="https://github.com/Brahim-semlali" aria-label="GitHub"><AiFillGithub /></a><a href="mailto:semlalibrahim34@gmail.com" aria-label="Email"><AiOutlineMail /></a></div></div>
          <div className="hero-quote reveal"><span>“</span><blockquote>{content.quote}</blockquote><i /><p>{content.quoteCopy}</p></div>
          <button className="scroll-cue" onClick={() => scrollTo("about")}><span>{content.scroll}</span><AiOutlineArrowDown /></button>
        </section>

        <section id="about" className="page-section about-section"><div className="section-heading reveal"><p className="eyebrow">{content.aboutTag} <i /></p><h2>{content.aboutTitle}</h2>{aboutCopy.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}</div></section>

        <section id="education" className="page-section education-section"><div className="education-panel"><div className="section-label"><span>{content.educationTag}</span><i /></div><h2 className="display-title education-title">{lang === "en" ? "Education" : "Formation"}</h2><div className="education-list-new"><article><b>2025 – 2027</b><h3>Master {lang === "en" ? "Information Systems Engineering" : "Ingénierie des Systèmes d'Information"}</h3><p>Faculté des Sciences Semlalia</p></article><article><b>2024 – 2025</b><h3>{lang === "en" ? "Professional Bachelor in Computer Engineering" : "Licence Professionnelle en Génie Informatique"}</h3><p>FPT Taroudant · {lang === "en" ? "Good honours" : "Mention Bien"}</p></article><article><b>2022 – 2024</b><h3>{lang === "en" ? "University Diploma in Computer Engineering" : "DEUP en Génie Informatique"}</h3><p>FPT Taroudant · {lang === "en" ? "Good standing" : "Mention Assez Bien"}</p></article></div><p className="language-line"><strong>{lang === "en" ? "Languages:" : "Langues :"}</strong> {lang === "en" ? "Arabic (native), French (good), English (intermediate)." : "Arabe (langue maternelle), Français (bon niveau), Anglais (intermédiaire)."}</p></div></section>

        <ExpertiseTechnologyPanel localizedExpertise={localizedExpertise} expertise={expertise} activeTech={activeTech} setActiveTech={setActiveTech} lang={lang} techGroupLabels={techGroupLabels} description={content.dossierCopy} title={content.expertiseTitle} copy={content.expertiseCopy} customLogos={portfolioData.skills.logos} />

        <section id="experience" className="page-section experience-section"><div className="section-label"><span>{content.experienceTag}</span><i /></div><h2 className="display-title">{content.experienceTitle}</h2><div className="timeline">{[...experienceData].reverse().map((item) => localizeExperience(item, lang)).map((item) => <article className="timeline-item" key={item.id}><div className="timeline-dot"><BsBriefcase /></div><div className="experience-card"><div className="experience-head"><div><h3>{item.role}</h3><h4>{item.company} · {item.location}</h4></div><div className="timeline-date">{item.period}</div></div><div className="experience-body"><div><p>{item.fullDescription}</p><div className="tag-list">{item.stack.map((tag) => <span key={tag}>{tag}</span>)}</div></div><ul>{item.tasks.map((task) => <li key={task}>{task}</li>)}</ul></div></div></article>)}</div></section>

        <section id="projects" className="page-section projects-section"><div className="center-heading"><p className="eyebrow">{content.projectsTag} <i /></p><h2 className="display-title">{content.projectsTitle}</h2><p className="muted-copy">{content.projectsCopy}</p></div><div className="projects-grid">{visibleProjects.map((project, index) => <article className={`project-card ${project.isOtherProjects ? "other-projects-card" : ""}`} key={`${project.title}-${index}`}><div className="project-image">{project.videoUrl ? <video src={project.videoUrl} controls preload="metadata" /> : project.image ? <img src={project.image} alt={project.title} loading="lazy" /> : project.CoverIcon ? <div className="project-cover"><project.CoverIcon aria-hidden="true" /></div> : <AiFillGithub aria-hidden="true" />}<span>0{index + 1}</span></div><div className="project-content"><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><div className="project-links"><a className="project-link" href={project.link} target="_blank" rel="noreferrer">{project.demoUrl ? (lang === "en" ? "VIEW DEMO" : "VOIR LA DÉMO") : (lang === "en" ? "VIEW ON GITHUB" : "VOIR SUR GITHUB")} <AiOutlineArrowDown /></a>{project.githubLink && project.githubLink !== project.link && <a className="project-link" href={project.githubLink} target="_blank" rel="noreferrer">GitHub <AiFillGithub /></a>}</div></div></article>)}</div></section>

        <section id="certifications" className="page-section certifications-section"><div className="section-label"><span>{content.certificationsTag}</span><i /></div><h2 className="display-title">{content.certificationsTitle}</h2><CertificationList lang={lang} /></section>

        <Github />
        <Leetcode />

        <section id="contact" className="contact-section page-section"><div><p className="eyebrow">CONTACT <i /></p><h2>{lang === "en" ? <>Let&apos;s work <br /><em>together.</em></> : <>Travaillons <br /><em>ensemble.</em></>}</h2><a className="primary-button" href="mailto:semlalibrahim34@gmail.com">{lang === "en" ? "SEND ME AN EMAIL" : "M'ÉCRIRE UN E-MAIL"} <AiOutlineSend /></a></div><div className="contact-meta"><span>{lang === "en" ? "PFE INTERNSHIP 2027" : "STAGE PFE 2027"}</span><strong>{lang === "en" ? "Available for 6 months from February 2027" : "Disponible 6 mois à partir de février 2027"}</strong><a href="mailto:semlalibrahim34@gmail.com">semlalibrahim34@gmail.com</a><small>© {new Date().getFullYear()} Brahim Semlali</small></div></section>
      </main>

      {terminalOpen && (
        <div className="terminal-backdrop" onClick={(event) => event.target === event.currentTarget && setTerminalOpen(false)}>
          <div className="terminal-window">
            <div className="terminal-bar"><span><i /><i /><i /></span><strong>bash — bs@portfolio: ~</strong><button onClick={() => setTerminalOpen(false)}><AiOutlineClose /> {lang === "en" ? "CLOSE" : "FERMER"}</button></div>
            <div className="terminal-body" ref={terminalBodyRef}>
              {terminalLines.map(([command, response], index) => (
                <div className="terminal-line" key={command + index}><strong><span className="terminal-prompt">bs@portfolio:~$</span> {command}</strong><p className={response === "ONLINE" ? "online" : ""}>{response}</p></div>
              ))}
              <div className="terminal-input"><strong><span className="terminal-prompt">bs@portfolio:~$</span></strong><input autoFocus onKeyDown={runCommand} placeholder={lang === "en" ? "Type a command or 'help'..." : "Entrez une commande ou 'help'..."} aria-label={lang === "en" ? "Terminal command" : "Commande terminal"} /></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PortfolioExperience;
