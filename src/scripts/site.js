(() => {
  const translations = {
    fr: {
      "meta.home.title": "Portfolio cybersécurité | Accueil",
      "meta.home.description": "Portfolio étudiant en cybersécurité : présentation, études, langues et compétences.",
      "meta.offensive.title": "Sécurité offensive | Portfolio cybersécurité",
      "meta.offensive.description": "Projets et apprentissages en cybersécurité offensive, dans des environnements autorisés.",
      "meta.defensive.title": "Sécurité défensive | Portfolio cybersécurité",
      "meta.defensive.description": "Projets et apprentissages en cybersécurité défensive : détection, analyse et réduction des risques.",
      "common.skip": "Aller au contenu",
      "common.brand": "Portfolio cybersécurité",
      "common.navLabel": "Navigation principale",
      "common.navHome": "Accueil",
      "common.navOffensive": "Offensive",
      "common.navDefensive": "Défensive",
      "common.languageSwitch": "Passer en anglais",
      "common.backHome": "← Retour à l'accueil",
      "common.footer": "Portfolio étudiant en cybersécurité",
      "common.footerNote": "Faits, projets autorisés et apprentissages.",
      "home.eyebrow": "Portfolio étudiant · cybersécurité",
      "home.title": "Comprendre les systèmes. Mieux les protéger.",
      "home.lede": "Étudiant en cybersécurité, je développe mes compétences des deux côtés : sécurité offensive et défense.",
      "home.ctaOffensive": "Explorer l'offensif",
      "home.ctaDefensive": "Explorer le défensif",
      "home.profileStatus": "Profil",
      "home.profileTitle": "En bref",
      "home.factName": "Nom",
      "home.factNameValue": "À renseigner",
      "home.factStudy": "Études",
      "home.factStudyValue": "À renseigner",
      "home.factLanguages": "Langues",
      "home.factLanguagesValue": "À renseigner",
      "home.factLocation": "Localisation",
      "home.factLocationValue": "Optionnelle",
      "home.profileNote": "Informations à personnaliser avant publication.",
      "home.aboutEyebrow": "01 / À propos",
      "home.aboutTitle": "Un profil en construction",
      "home.aboutIntro": "Cette page donnera les informations essentielles pour comprendre mon parcours, mes études et les sujets que j'explore.",
      "home.studyTitle": "Études",
      "home.studyCopy": "Formation, établissement et période seront ajoutés ici.",
      "home.languagesTitle": "Langues",
      "home.languagesCopy": "Langues parlées et niveau à préciser.",
      "home.basicsTitle": "Compétences de base",
      "home.basicsCopy": "Systèmes, réseaux, programmation et outils seront renseignés selon mon expérience réelle.",
      "home.foundationEyebrow": "02 / Fondations",
      "home.foundationTitle": "Les bases avant les spécialisations",
      "home.foundationIntro": "Les compétences affichées seront accompagnées d'exemples concrets et resteront à compléter.",
      "home.foundationSystems": "Systèmes & réseaux",
      "home.foundationCode": "Programmation & scripts",
      "home.foundationSecurity": "Principes de sécurité",
      "home.foundationTodo": "À compléter",
      "home.pathsEyebrow": "03 / Parcours",
      "home.pathsTitle": "Deux angles, un même objectif",
      "home.pathOffensiveLabel": "01 — Observer et évaluer",
      "home.pathOffensiveTitle": "Sécurité offensive",
      "home.pathOffensiveCopy": "Projets autorisés, apprentissages et méthodes d'évaluation.",
      "home.pathDefensiveLabel": "02 — Détecter et renforcer",
      "home.pathDefensiveTitle": "Sécurité défensive",
      "home.pathDefensiveCopy": "Projets de détection, d'analyse et d'amélioration de la sécurité.",
      "offensive.eyebrow": "02 / Perspective offensive",
      "offensive.title": "Comprendre comment les systèmes peuvent être mis à l'épreuve.",
      "offensive.lede": "Cette page rassemblera les connaissances et projets menés en laboratoire, en CTF ou avec une autorisation explicite.",
      "offensive.topicsEyebrow": "01 / Connaissances",
      "offensive.topicsTitle": "Sujets à documenter",
      "offensive.topicsIntro": "Ces catégories sont des pistes de présentation, pas des compétences revendiquées. Elles seront précisées avec des exemples réels.",
      "offensive.topicOneTitle": "Applications web",
      "offensive.topicOneCopy": "Notions étudiées, exercices autorisés et apprentissages à renseigner.",
      "offensive.topicTwoTitle": "Systèmes & réseaux",
      "offensive.topicTwoCopy": "Environnements de test, méthodologie et outils à préciser.",
      "offensive.topicThreeTitle": "CTF & laboratoires",
      "offensive.topicThreeCopy": "Plateformes, challenges et comptes rendus qui peuvent être partagés.",
      "offensive.projectsEyebrow": "02 / Réalisations",
      "offensive.projectsTitle": "Projets offensifs",
      "offensive.emptyTitle": "Les projets seront ajoutés ici",
      "offensive.emptyCopy": "Chaque fiche présentera le contexte, le périmètre autorisé, la démarche, les résultats expurgés et les recommandations.",
      "offensive.ethics": "Les activités décrites doivent rester limitées aux environnements autorisés. Aucun secret ni donnée sensible ne sera publié.",
      "defensive.eyebrow": "03 / Perspective défensive",
      "defensive.title": "Détecter, comprendre et réduire les risques.",
      "defensive.lede": "Cette page présentera les projets et apprentissages qui contribuent à mieux protéger les systèmes et leurs utilisateurs.",
      "defensive.topicsEyebrow": "01 / Connaissances",
      "defensive.topicsTitle": "Sujets à documenter",
      "defensive.topicsIntro": "Ces catégories sont des pistes de présentation, pas des compétences revendiquées. Elles seront précisées avec des exemples réels.",
      "defensive.topicOneTitle": "Journaux & détection",
      "defensive.topicOneCopy": "Sources de données, scénarios de test et méthodes d'analyse à renseigner.",
      "defensive.topicTwoTitle": "Durcissement",
      "defensive.topicTwoCopy": "Mesures de réduction du risque et vérifications à documenter.",
      "defensive.topicThreeTitle": "Investigation",
      "defensive.topicThreeCopy": "Exercices simulés, analyse et enseignements à préciser.",
      "defensive.projectsEyebrow": "02 / Réalisations",
      "defensive.projectsTitle": "Projets défensifs",
      "defensive.emptyTitle": "Les projets seront ajoutés ici",
      "defensive.emptyCopy": "Chaque fiche décrira le scénario, les observations, les mesures de détection ou de remédiation et les limites de l'exercice."
    },
    en: {
      "meta.home.title": "Cybersecurity Portfolio | Home",
      "meta.home.description": "Cybersecurity student portfolio: profile, education, languages, and foundational skills.",
      "meta.offensive.title": "Offensive Security | Cybersecurity Portfolio",
      "meta.offensive.description": "Offensive security projects and learning in authorized environments.",
      "meta.defensive.title": "Defensive Security | Cybersecurity Portfolio",
      "meta.defensive.description": "Defensive security projects and learning in detection, analysis, and risk reduction.",
      "common.skip": "Skip to content",
      "common.brand": "Cybersecurity portfolio",
      "common.navLabel": "Main navigation",
      "common.navHome": "Home",
      "common.navOffensive": "Offensive",
      "common.navDefensive": "Defensive",
      "common.languageSwitch": "Switch to French",
      "common.backHome": "← Back to home",
      "common.footer": "Cybersecurity student portfolio",
      "common.footerNote": "Real learning, authorized projects, and progress.",
      "home.eyebrow": "Student portfolio · cybersecurity",
      "home.title": "Understand systems. Help make them safer.",
      "home.lede": "I am a cybersecurity student building skills from both sides: offensive security and defense.",
      "home.ctaOffensive": "Explore offensive security",
      "home.ctaDefensive": "Explore defensive security",
      "home.profileStatus": "Profile",
      "home.profileTitle": "At a glance",
      "home.factName": "Name",
      "home.factNameValue": "To be added",
      "home.factStudy": "Education",
      "home.factStudyValue": "To be added",
      "home.factLanguages": "Languages",
      "home.factLanguagesValue": "To be added",
      "home.factLocation": "Location",
      "home.factLocationValue": "Optional",
      "home.profileNote": "Personal details to be completed before publishing.",
      "home.aboutEyebrow": "01 / About",
      "home.aboutTitle": "A profile in progress",
      "home.aboutIntro": "This page will share the essentials of my background, studies, and the topics I am exploring.",
      "home.studyTitle": "Education",
      "home.studyCopy": "Program, institution, and dates will be added here.",
      "home.languagesTitle": "Languages",
      "home.languagesCopy": "Languages spoken and proficiency levels to be added.",
      "home.basicsTitle": "Foundational skills",
      "home.basicsCopy": "Systems, networking, programming, and tools will reflect my actual experience.",
      "home.foundationEyebrow": "02 / Foundations",
      "home.foundationTitle": "Foundations before specializations",
      "home.foundationIntro": "Listed skills will be supported by concrete examples and completed as I gain experience.",
      "home.foundationSystems": "Systems & networking",
      "home.foundationCode": "Programming & scripting",
      "home.foundationSecurity": "Security fundamentals",
      "home.foundationTodo": "To be completed",
      "home.pathsEyebrow": "03 / Explore",
      "home.pathsTitle": "Two perspectives, one goal",
      "home.pathOffensiveLabel": "01 — Assess and understand",
      "home.pathOffensiveTitle": "Offensive security",
      "home.pathOffensiveCopy": "Authorized projects, learning, and assessment methodology.",
      "home.pathDefensiveLabel": "02 — Detect and strengthen",
      "home.pathDefensiveTitle": "Defensive security",
      "home.pathDefensiveCopy": "Projects in detection, analysis, and security improvement.",
      "offensive.eyebrow": "02 / Offensive perspective",
      "offensive.title": "Understand how systems can be put to the test.",
      "offensive.lede": "This page will collect knowledge and projects from labs, CTFs, and explicitly authorized environments.",
      "offensive.topicsEyebrow": "01 / Knowledge",
      "offensive.topicsTitle": "Topics to document",
      "offensive.topicsIntro": "These categories are suggestions for organizing the page, not claims of expertise. They will be supported by real examples.",
      "offensive.topicOneTitle": "Web applications",
      "offensive.topicOneCopy": "Topics studied, authorized exercises, and lessons to be added.",
      "offensive.topicTwoTitle": "Systems & networking",
      "offensive.topicTwoCopy": "Test environments, methodology, and tools to be specified.",
      "offensive.topicThreeTitle": "CTFs & labs",
      "offensive.topicThreeCopy": "Platforms, challenges, and write-ups that can be shared.",
      "offensive.projectsEyebrow": "02 / Work",
      "offensive.projectsTitle": "Offensive projects",
      "offensive.emptyTitle": "Projects will appear here",
      "offensive.emptyCopy": "Each entry will cover its context, authorized scope, approach, sanitized results, and recommendations.",
      "offensive.ethics": "Activities described here must be limited to authorized environments. No secrets or sensitive data will be published.",
      "defensive.eyebrow": "03 / Defensive perspective",
      "defensive.title": "Detect, understand, and reduce risk.",
      "defensive.lede": "This page will showcase projects and learning that help protect systems and the people who use them.",
      "defensive.topicsEyebrow": "01 / Knowledge",
      "defensive.topicsTitle": "Topics to document",
      "defensive.topicsIntro": "These categories are suggestions for organizing the page, not claims of expertise. They will be supported by real examples.",
      "defensive.topicOneTitle": "Logs & detection",
      "defensive.topicOneCopy": "Data sources, test scenarios, and analysis methods to be added.",
      "defensive.topicTwoTitle": "Hardening",
      "defensive.topicTwoCopy": "Risk-reduction measures and verification steps to document.",
      "defensive.topicThreeTitle": "Investigation",
      "defensive.topicThreeCopy": "Simulated exercises, analysis, and lessons to be specified.",
      "defensive.projectsEyebrow": "02 / Work",
      "defensive.projectsTitle": "Defensive projects",
      "defensive.emptyTitle": "Projects will appear here",
      "defensive.emptyCopy": "Each entry will describe the scenario, observations, detection or remediation measures, and exercise limitations."
    }
  };

  const languageButton = document.querySelector("[data-language-toggle]");
  const currentPage = document.body.dataset.page;
  let currentLanguage = new URLSearchParams(window.location.search).get("lang") === "en" ? "en" : "fr";

  function applyLanguage(language) {
    const messages = translations[language];
    if (!messages) {
      throw new Error(`Unsupported language: ${language}`);
    }

    document.documentElement.lang = language;

    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const key = element.dataset.i18n;
      if (!(key in messages)) {
        throw new Error(`Missing ${language} translation: ${key}`);
      }
      element.textContent = messages[key];
    });

    document.querySelectorAll("[data-i18n-content]").forEach((element) => {
      const key = element.dataset.i18nContent;
      if (!(key in messages)) {
        throw new Error(`Missing ${language} translation: ${key}`);
      }
      element.setAttribute("content", messages[key]);
    });

    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      const key = element.dataset.i18nAriaLabel;
      if (!(key in messages)) {
        throw new Error(`Missing ${language} translation: ${key}`);
      }
      element.setAttribute("aria-label", messages[key]);
    });

    languageButton.setAttribute("aria-label", messages["common.languageSwitch"]);
    languageButton.classList.toggle("is-english", language === "en");

    document.querySelectorAll("[data-nav]").forEach((link) => {
      if (link.dataset.nav === currentPage) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    document.querySelectorAll("a[data-page-link]").forEach((link) => {
      const url = new URL(link.getAttribute("href"), window.location.href);
      if (language === "en") {
        url.searchParams.set("lang", "en");
      } else {
        url.searchParams.delete("lang");
      }
      link.href = `${url.pathname}${url.search}${url.hash}`;
    });

    const currentUrl = new URL(window.location.href);
    if (language === "en") {
      currentUrl.searchParams.set("lang", "en");
    } else {
      currentUrl.searchParams.delete("lang");
    }
    window.history.replaceState(null, "", `${currentUrl.pathname}${currentUrl.search}${currentUrl.hash}`);
  }

  languageButton.addEventListener("click", () => {
    currentLanguage = currentLanguage === "fr" ? "en" : "fr";
    applyLanguage(currentLanguage);
  });

  applyLanguage(currentLanguage);
})();
