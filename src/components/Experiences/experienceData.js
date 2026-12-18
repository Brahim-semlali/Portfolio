// Données des expériences professionnelles, de la plus ancienne à la plus récente.
// Les textes sont bilingues ({ fr, en }) ; localizeExperience() renvoie la langue demandée.

const experienceData = [
    {
        id: "titrit",
        company: "Titrit Technologies",
        role: { fr: "Développeur Full Stack (Stage PFE de Licence)", en: "Full Stack Developer (Bachelor's final-year internship)" },
        period: "04/2025 – 08/2025",
        location: { fr: "Casablanca, Maroc", en: "Casablanca, Morocco" },
        logo: "/Images/experience/titrit-logo.png",
        shortDescription: {
            fr: "Portail web de gestion du cycle de vie des tokens de paiement bancaire.",
            en: "Web portal managing the lifecycle of bank payment tokens.",
        },
        fullDescription: {
            fr: "Portail de gestion du cycle de vie des tokens de paiement bancaire, de leur création à leur révocation, en lien avec un fournisseur TSP (Token Service Provider).",
            en: "Portal managing the full lifecycle of bank payment tokens, from creation to revocation, connected to a Token Service Provider (TSP).",
        },
        tasks: {
            fr: [
                "Interface React.js responsive avec authentification JWT et gestion des rôles / permissions",
                "Backend Django REST Framework connecté à PostgreSQL et au TSP via une API REST sécurisée",
                "Journalisation de toutes les actions sensibles",
                "Simulation HTTPS en local avec mkcert pour tester la sécurité",
            ],
            en: [
                "Responsive React.js interface with JWT authentication and role / permission management",
                "Django REST Framework backend connected to PostgreSQL and to the TSP through a secured REST API",
                "Logging of every sensitive action",
                "Local HTTPS simulation with mkcert to test security",
            ],
        },
        stack: ["React.js", "Django REST Framework", "PostgreSQL", "JWT", "mkcert", "Postman"],
        ghLink: "https://github.com/Brahim-semlali/life-cycle-token",
        demoLink: "",
        images: [
            "/Images/experience/titrit-1.png",
            "/Images/experience/titrit-2.png",
        ],
    },
    {
        id: "orchid-island",
        company: "Orchid Island",
        role: { fr: "Développeur Full Stack (Stage)", en: "Full Stack Developer (Internship)" },
        period: "05/2026 – 07/2026",
        location: { fr: "Marrakech, Maroc", en: "Marrakech, Morocco" },
        logo: "/Images/experience/orchid-logo.png",
        shortDescription: {
            fr: "Plateforme PropTech d'intelligence foncière.",
            en: "PropTech land-intelligence platform.",
        },
        fullDescription: {
            fr: "Plateforme PropTech d'intelligence foncière : migration et exploitation de données géospatiales, puis application cartographique interactive pour visualiser et interroger le foncier par zone et par secteur.",
            en: "PropTech land-intelligence platform: migration and use of geospatial data, then an interactive map application to view and query land by zone and by sector.",
        },
        tasks: {
            fr: [
                "Migration des données géospatiales de MapInfo vers PostGIS",
                "Automatisation de l'import des couches (zones, bornes, voiries) avec ogr2ogr et des scripts SQL",
                "Application cartographique React / Spring Boot avec filtre par secteur et fiche d'information par zone",
                "Assistant RAG (FastAPI, LangChain, pgvector) pour interroger 60 documents fonciers scannés",
            ],
            en: [
                "Migration of geospatial data from MapInfo to PostGIS",
                "Automated import of map layers (zones, markers, roads) with ogr2ogr and SQL scripts",
                "React / Spring Boot map application with sector filter and an information panel per zone",
                "RAG assistant (FastAPI, LangChain, pgvector) to query 60 scanned land documents",
            ],
        },
        stack: ["React", "Spring Boot", "PostGIS", "PostgreSQL", "FastAPI", "LangChain"],
        ghLink: "",
        demoLink: "",
        images: [
            "/Images/experience/orchid-1.png",
            "/Images/experience/orchid-2.png",
        ],
    },
    {
        id: "vactis",
        company: "Vactis",
        role: { fr: "Développeur Full Stack (Stage)", en: "Full Stack Developer (Internship)" },
        period: "07/2026 – 10/2026",
        location: { fr: "Marrakech, Maroc", en: "Marrakech, Morocco" },
        logo: "/Images/experience/vactis-logo.png",
        shortDescription: {
            fr: "Suivi de la relation médecins pour un laboratoire d'analyses.",
            en: "Doctor relationship tracking for a medical laboratory.",
        },
        fullDescription: {
            fr: "Système de suivi de la relation médecins pour un laboratoire d'analyses : indicateurs d'activité par médecin, détection automatique des périodes d'inactivité ou de ralentissement, et notifications pour relancer les médecins concernés.",
            en: "Doctor relationship tracking system for a medical laboratory: activity indicators per doctor, automatic detection of inactivity or slowdown, and notifications to follow up with the doctors concerned.",
        },
        tasks: {
            fr: [
                "Backend Spring Boot et frontend React avec authentification JWT",
                "Moteur de scoring (potentiel, performance, poids économique) et segmentation automatique des médecins (A/B/C/D)",
                "Menus dynamiques et contrôle d'accès basé sur les rôles",
                "Historique des retours terrain et notifications de relance",
                "Modèle conceptuel de données et documentation de l'API avec Swagger",
            ],
            en: [
                "Spring Boot backend and React frontend with JWT authentication",
                "Scoring engine (potential, performance, economic weight) and automatic segmentation of doctors (A/B/C/D)",
                "Dynamic menus and role-based access control",
                "History of field feedback and follow-up notifications",
                "Conceptual data model and API documentation with Swagger",
            ],
        },
        stack: ["Spring Boot", "React", "PostgreSQL", "JWT", "API REST", "Swagger"],
        ghLink: "https://github.com/Brahim-semlali/Vactis-Backend",
        demoLink: "",
        images: [
            "/Images/experience/vactis-1.png",
            "/Images/experience/vactis-2.png",
        ],
    },
];

const pick = (value, lang) =>
    value && typeof value === "object" && !Array.isArray(value) ? value[lang] || value.fr : value;

export function localizeExperience(item, lang) {
    return {
        ...item,
        role: pick(item.role, lang),
        location: pick(item.location, lang),
        shortDescription: pick(item.shortDescription, lang),
        fullDescription: pick(item.fullDescription, lang),
        tasks: pick(item.tasks, lang),
    };
}

export default experienceData;
