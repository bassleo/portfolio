# Portfolio cybersécurité

Portfolio d'un étudiant en cybersécurité, conçu pour présenter ses compétences, ses projets et sa progression. Il met en regard deux approches complémentaires : la sécurité offensive et la défense des systèmes.

> **État du projet :** structure initiale — version `v0.1.1`.

## Objectifs

- Présenter un profil, un parcours et des objectifs professionnels.
- Documenter des projets pratiques avec leur contexte, leur démarche et leurs résultats.
- Illustrer les compétences offensives et défensives sans réduire la cybersécurité à une seule spécialité.
- Garder un portfolio clair, vérifiable et régulièrement mis à jour.

## Axes du portfolio

### Sécurité offensive

Cette section présentera des exercices réalisés dans des environnements autorisés : laboratoires, CTF, plateformes d'entraînement ou systèmes pour lesquels une autorisation explicite a été obtenue.

Exemples de sujets : méthodologie de test d'intrusion, analyse de surface d'attaque, évaluation d'applications en laboratoire et rédaction de rapports de vulnérabilités.

### Sécurité défensive

Cette section montrera comment détecter, comprendre et réduire les risques, notamment au moyen de :

- analyse de journaux et investigation d'incidents simulés ;
- détection et réponse à des comportements suspects ;
- durcissement de systèmes et gestion des vulnérabilités ;
- règles de détection, tableaux de bord et documentation de procédures.

### Projets transverses

Les projets pourront relier les deux perspectives : reproduire un scénario dans un laboratoire, observer les traces produites, puis proposer des mesures de détection et de remédiation.

## Arborescence cible

```text
portfolio/
├── README.md
├── public/
│   ├── images/
│   │   └── .gitkeep
│   └── documents/
│       └── .gitkeep
├── src/
│   ├── components/
│   │   └── .gitkeep
│   ├── content/
│   │   ├── profile/
│   │   │   └── profile.md
│   │   ├── projects/
│   │   │   ├── offensive/
│   │   │   │   └── README.md
│   │   │   ├── defensive/
│   │   │   │   └── README.md
│   │   │   └── transversal/
│   │   │       └── README.md
│   │   ├── skills/
│   │   │   └── skills.md
│   │   └── certifications/
│   │       └── certifications.md
│   ├── pages/
│   │   └── .gitkeep
│   └── styles/
│       └── .gitkeep
└── docs/
    ├── methodology/
    │   └── README.md
    └── project-reports/
        └── template.md
```

Cette arborescence sépare les contenus du futur site de son interface. Les dossiers `components`, `pages` et `styles` attendent le choix d'une technologie ; les fichiers `.gitkeep` permettent de conserver ces dossiers dans Git. Les contenus des projets sont séparés par domaine pour faciliter leur lecture, tandis que les composants et styles partagés resteront communs.

## Présentation d'un projet

Chaque fiche projet devrait, dans la mesure du possible, préciser :

1. **Contexte et objectif** — environnement, périmètre et question étudiée.
2. **Méthode** — démarche suivie et outils pertinents.
3. **Résultats** — observations, captures ou indicateurs expurgés de toute donnée sensible.
4. **Analyse** — limites, enseignements et risques identifiés.
5. **Améliorations** — mesures de prévention, détection ou remédiation.

## Éthique et sécurité

Les démonstrations offensives sont limitées aux environnements de laboratoire ou aux systèmes explicitement autorisés. Aucune donnée personnelle, information confidentielle, adresse sensible ou preuve permettant de compromettre un tiers ne doit être publiée. Les rapports partagés sont expurgés et privilégient les enseignements et les mesures correctives.

## Évolutions prévues

- [ ] Définir l'identité visuelle et la technologie du site.
- [ ] Renseigner la présentation du profil et les moyens de contact.
- [ ] Publier des fiches de projets offensifs et défensifs réalisés en environnement autorisé.
- [ ] Ajouter les compétences, formations et certifications pertinentes.
- [ ] Préparer le déploiement du portfolio.
