"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import {
  AUTRES_REALISATIONS,
  COMPETENCES,
  FORMATIONS,
  INFOS_PERSONNELLES,
  LOISIR,
  PROJETS_APPLICATIFS,
  REALISATIONS,
} from "@/lib/data";

type Projet = (typeof REALISATIONS)[number];
type Experience = (typeof AUTRES_REALISATIONS)[number];

const pseudoCodeInscription = `donnees = valider_le_formulaire_avec_zod(formulaire)\nutilisateur_id = null\norganisation_id = null\n\nessayer :\n    utilisateur = creer_le_compte_clerk(donnees)\n    utilisateur_id = utilisateur.id\n\n    organisation = creer_le_workspace(donnees)\n    organisation_id = organisation.id\n\n    rattacher_utilisateur(organisation, role="ADMIN")\n    ouvrir_le_sous_domaine(organisation.slug)\n\nsauf erreur :\n    si utilisateur_id existe : supprimer_le_compte_clerk(utilisateur_id)\n    si organisation_id existe : supprimer_le_workspace(organisation_id)\n    retourner_une_erreur_explicite`;

export default function Page() {
  const [projetOuvert, setProjetOuvert] = useState<Projet | null>(null);
  const [experienceOuverte, setExperienceOuverte] = useState<Experience | null>(null);
  const [menuOuvert, setMenuOuvert] = useState(false);

  const fermerProjet = useCallback(() => {
    setProjetOuvert(null);
    if (window.location.hash === "#details-nexus-flow") {
      window.history.replaceState(window.history.state, "", `${window.location.pathname}${window.location.search}#projets`);
    }
  }, []);

  useEffect(() => {
    const synchroniserDetails = () => {
      if (window.location.hash === "#details-nexus-flow") {
        const projet = REALISATIONS.find((item) => item.id === "nexus-flow");
        if (projet) setProjetOuvert(projet);
      } else {
        setProjetOuvert((projet) => projet?.id === "nexus-flow" ? null : projet);
      }
    };

    synchroniserDetails();
    window.addEventListener("hashchange", synchroniserDetails);
    return () => window.removeEventListener("hashchange", synchroniserDetails);
  }, []);

  useEffect(() => {
    if (!projetOuvert && !experienceOuverte) return;
    const fermerAvecEchap = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        fermerProjet();
        setExperienceOuverte(null);
      }
    };
    const overflowInitial = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", fermerAvecEchap);
    return () => {
      document.body.style.overflow = overflowInitial;
      window.removeEventListener("keydown", fermerAvecEchap);
    };
  }, [projetOuvert, experienceOuverte, fermerProjet]);

  const fermerMenu = () => setMenuOuvert(false);
  const capturesProjet = projetOuvert
    ? [
        {
          image: projetOuvert.image,
          alt: projetOuvert.imageAlt,
          legende: projetOuvert.id === "afterish" ? "Page d’accueil After’ish" : "Tableau de bord de Nexus Flow OS",
          width: projetOuvert.id === "afterish" ? 1920 : 2396,
          height: projetOuvert.id === "afterish" ? 1200 : 727,
        },
        {
          image: projetOuvert.capture.image,
          alt: projetOuvert.capture.alt,
          legende: projetOuvert.capture.legende,
          width: projetOuvert.id === "afterish" ? 1299 : 1297,
          height: projetOuvert.id === "afterish" ? 675 : 777,
        },
        ...("capturesSupplementaires" in projetOuvert ? projetOuvert.capturesSupplementaires ?? [] : []),
      ]
    : [];

  return (
    <div className="portfolio-page">
      <a className="skip-link" href="#contenu">Aller au contenu</a>
      <header className="old-header">
        <div className="conteneur header-inner">
          <a className="brand-name" href="#accueil">{INFOS_PERSONNELLES.nom}</a>
          <nav className="desktop-nav" aria-label="Navigation principale">
            <a href="#projets">Projets</a>
            <a href="#parcours">Expériences</a>
            <a href="#competences">Compétences</a>
            <a href="#contact">Contact</a>
            <a
              className="cv-nav"
              href={INFOS_PERSONNELLES.cvPdf}
              download="CV-Yekzan-KUS.pdf"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                padding: "9px 18px",
                borderRadius: "9999px",
                background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
                color: "#ffffff",
                fontWeight: 600,
                fontSize: "0.9rem",
                boxShadow: "0 4px 14px rgba(15, 23, 42, 0.22)",
                border: "1px solid rgba(255, 255, 255, 0.14)",
                textDecoration: "none",
              }}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>Télécharger le CV</span>
            </a>
          </nav>
          <button className="menu-toggle" type="button" aria-expanded={menuOuvert} aria-controls="menu-mobile" aria-label={menuOuvert ? "Fermer le menu" : "Ouvrir le menu"} onClick={() => setMenuOuvert(!menuOuvert)}>
            <span /><span /><span />
          </button>
        </div>
        {menuOuvert && <nav id="menu-mobile" className="mobile-nav" aria-label="Navigation mobile">
          <a href="#projets" onClick={fermerMenu}>Projets</a><a href="#parcours" onClick={fermerMenu}>Expériences</a><a href="#competences" onClick={fermerMenu}>Compétences</a><a href="#contact" onClick={fermerMenu}>Contact</a><a href={INFOS_PERSONNELLES.cvPdf} download onClick={fermerMenu}>Télécharger mon CV (PDF)</a>
        </nav>}
      </header>

      <main id="contenu" className="conteneur main-content">
        <section className="profile-section" id="accueil">
          <div className="profile-copy">
            <h1>{INFOS_PERSONNELLES.nom}</h1>
            <p className="profile-role">Développeur web · PHP / Laravel · IA appliquée</p>
            <p className="profile-bio">{INFOS_PERSONNELLES.bio}</p>
            <div className="profile-facts"><span>Villefranche-sur-Saône · Rhône</span><span>Sites web &amp; applications en production</span><span>PHP · Laravel · JavaScript</span><span>IA intégrée aux outils métier</span></div>
            <div className="profile-links">
              <a className="button button-dark" href={`mailto:${INFOS_PERSONNELLES.email}`}>Me contacter</a>
              <a className="button button-light" href={INFOS_PERSONNELLES.github} target="_blank" rel="noreferrer">GitHub</a>
              <a className="button button-light" href={INFOS_PERSONNELLES.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
              <a className="button button-light" href={INFOS_PERSONNELLES.cvPdf} download="CV-Yekzan-KUS.pdf">Télécharger le CV</a>
            </div>
          </div>
          <div className="profile-photo"><Image src={INFOS_PERSONNELLES.portrait} alt="Portrait de Yekzan KUS" fill priority sizes="(max-width: 640px) 112px, 144px" /></div>
        </section>

        <section id="projets" className="content-section">
          <div className="section-title"><div><h2>Réalisations en entreprise</h2><p>Projets auxquels j’ai contribué pendant mes stages.</p></div></div>
          <div className="project-cards">
            {REALISATIONS.map((projet) => (
              <article className="featured-card" key={projet.id}>
                <div className={`featured-image${projet.id === "afterish" ? " featured-image--afterish" : " featured-image--dashboard"}`}><Image src={projet.image} alt={projet.imageAlt} fill sizes="(max-width: 700px) min(calc(100vw - 32px), 520px), (max-width: 900px) calc(100vw - 48px), 50vw" /></div>
                <div className="featured-content">
                  <div className="card-meta"><span>{projet.entreprise}</span><span>{projet.periode}</span></div>
                  <p className="card-kicker">{projet.id === "afterish" ? "Site associatif · WordPress" : "CRM SaaS · assistant IA"}</p>
                  <h3>{projet.titre}</h3>
                  <p className="card-subtitle">{projet.sousTitre}</p>
                  <p className="card-description">{"resume" in projet ? projet.resume : projet.introduction}</p>
                  {projet.id === "afterish" && <div className="featured-outcome" aria-label="Résultats du portail After’ish">
                    <p><strong>{projet.resultats[1].valeur}</strong><span>{projet.resultats[1].libelle}</span></p>
                    <div><span>Portail livré en {projet.resultats[0].valeur}</span><span>{projet.resultats[2].valeur} {projet.resultats[2].libelle}</span></div>
                  </div>}
                  <div className="technology-line">{projet.technologies}</div>
                  <div className="card-actions">
                    {projet.id === "nexus-flow"
                      ? <a className="button button-dark" href="#details-nexus-flow">Voir les détails</a>
                      : <button className="button button-dark" type="button" onClick={() => setProjetOuvert(projet)}>Voir les détails</button>}
                    <a className="button button-light" href={projet.lien} target="_blank" rel="noreferrer">{projet.id === "afterish" ? "Aller sur le site" : "Ouvrir la connexion"}<span aria-hidden="true"> ↗</span></a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="parcours" className="content-section">
          <div className="section-title"><div><h2>Autres expériences</h2><p>Les sites et outils que j’ai réalisés au cours de mes stages.</p></div></div>
          <div className="experience-cards">{AUTRES_REALISATIONS.map((experience) => {
            const preview = "vignette" in experience
              ? { ...experience.captures[0], ...experience.vignette }
              : experience.captures[0];
            return <article className="experience-card" key={experience.id}>
              {preview.url
                ? <a className={`experience-card-preview${experience.id === "rougevert" ? " experience-card-preview--unsa" : ""}`} href={preview.url} target="_blank" rel="noreferrer" aria-label={`Ouvrir le site : ${preview.titre}`}><Image src={preview.src} alt={preview.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 500px" /></a>
                : <button className="experience-card-preview" type="button" onClick={() => setExperienceOuverte(experience)} aria-label={`Voir les détails : ${experience.entreprise}`}><Image src={preview.src} alt={preview.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 900px) 50vw, 500px" /></button>}
              <div className="experience-card-body">
                <header className="experience-card-header"><div><p className="experience-date">{experience.entreprise} · {experience.periode}</p><h3>{experience.role}</h3></div></header>
                <div className="experience-card-copy"><p className="experience-summary">{experience.description}</p><p className="technology-line">{experience.technologies}</p></div>
                <div className="experience-card-actions">
                  {experience.captures.filter((capture) => capture.url).map((capture) => <a className="button button-light" key={capture.src} href={capture.url} target="_blank" rel="noreferrer">{"lienLabel" in capture ? capture.lienLabel : "Voir le site"}<span aria-hidden="true"> ↗</span></a>)}
                  <button className="button button-dark" type="button" onClick={() => setExperienceOuverte(experience)}>Voir les détails</button>
                </div>
              </div>
            </article>;
          })}</div>
        </section>

        <section className="content-section">
          <div className="section-title"><div><h2>Projets applicatifs</h2><p>Applications en développement et projets personnels.</p></div></div>
          <div className="small-project-grid">{PROJETS_APPLICATIFS.map((projet) => <article className="small-project" key={projet.titre}><p className="small-project-type">{projet.type}</p><h3>{projet.titre}</h3><p>{projet.description}</p><p className="technology-line">{projet.donnees}</p><div className="small-project-links"><a href={projet.url} target="_blank" rel="noreferrer">{projet.type === "Projet en développement" ? "Voir le dépôt GitHub ↗" : "Voir le projet ↗"}</a>{projet.url !== projet.github && <a href={projet.github} target="_blank" rel="noreferrer">Code ↗</a>}</div></article>)}</div>
        </section>

        <section id="competences" className="content-section two-column-section">
          <div><div className="section-title"><div><h2>Compétences techniques</h2><p>Langages, outils et méthodes, regroupés par domaine.</p></div></div><div className="skill-cards">{COMPETENCES.map((competence) => <article className="skill-card" key={competence.titre}><h3>{competence.titre}</h3><p>{competence.description}</p><div className="skill-groups">{competence.groupes.map((groupe) => <p className="skill-group" key={groupe.libelle}><span>{groupe.libelle}</span><strong>{groupe.valeurs}</strong></p>)}</div></article>)}</div></div>
          <div><div className="section-title"><div><h2>Formation</h2><p>Mon parcours en informatique.</p></div></div><div className="education-list">{FORMATIONS.map((formation) => <article className="education-card" key={formation.diplome}><div><h3>{formation.diplome}</h3><p>{formation.etablissement}</p></div><span>{formation.periode}</span><p>{formation.detail}</p></article>)}</div><div className="interest-card"><h3>En dehors du développement</h3><p>{LOISIR}</p></div></div>
        </section>

        <section id="cv" className="content-section">
          <div className="section-title">
            <div>
              <h2>Mon CV</h2>
              <p>Consultez mon parcours directement ci-dessous ou téléchargez-le en PDF.</p>
            </div>
            <a className="button button-dark" href={INFOS_PERSONNELLES.cvPdf} download="CV-Yekzan-KUS.pdf">Télécharger le CV (PDF)</a>
          </div>
          <div style={{ width: "100%", height: "820px", border: "1px solid rgba(15, 23, 42, 0.12)", borderRadius: "12px", overflow: "hidden", background: "#f8fafc" }}>
            <object data={`${INFOS_PERSONNELLES.cvPdf}#view=FitH`} type="application/pdf" width="100%" height="100%" aria-label="CV de Yekzan KUS">
              <iframe src={`${INFOS_PERSONNELLES.cvPdf}#view=FitH`} title="CV de Yekzan KUS" width="100%" height="100%" style={{ border: "none" }} />
            </object>
          </div>
        </section>

        <section id="contact" className="contact-section"><div><h2>Contact</h2><p>Tu as un projet, une idée à transformer en application ou un outil à améliorer ? Écris-moi, je serai ravi d’en discuter.</p></div><div className="contact-list"><a href={`mailto:${INFOS_PERSONNELLES.email}`}>{INFOS_PERSONNELLES.email}</a><a href={`tel:${INFOS_PERSONNELLES.telephoneBrut}`}>{INFOS_PERSONNELLES.telephone}</a><span>{INFOS_PERSONNELLES.localisation}</span></div></section>
      </main>

      <footer className="old-footer"><div className="conteneur footer-inner"><p>© {new Date().getFullYear()} {INFOS_PERSONNELLES.nom}</p><div><a href={INFOS_PERSONNELLES.github} target="_blank" rel="noreferrer">GitHub</a><a href={INFOS_PERSONNELLES.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={INFOS_PERSONNELLES.cvPdf} download>CV PDF</a></div></div></footer>

      {projetOuvert && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) fermerProjet(); }}>
        <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
          <div className="modal-heading"><div><p className="card-meta">{projetOuvert.entreprise} · {projetOuvert.periode}</p><h2 id="modal-title">{projetOuvert.titre}</h2><p>{projetOuvert.sousTitre}</p></div><button className="modal-close" type="button" aria-label="Fermer les détails" onClick={fermerProjet}>×</button></div>
          <p className="modal-intro">{projetOuvert.introduction}</p>
          <div className="modal-results">{projetOuvert.resultats.map((resultat) => <div key={resultat.libelle}><strong>{resultat.valeur}</strong><span>{resultat.libelle}</span></div>)}</div>
          <div className="modal-section"><h3>Ce que j’ai fait</h3><ul>{projetOuvert.mission.map((mission) => <li key={mission}>{mission}</li>)}</ul></div>
          {projetOuvert.id === "nexus-flow" && <div className="modal-section"><h3>L’assistant IA dans le CRM</h3><p>J’ai participé à l’intégration de l’API Infomaniak AI. L’assistant peut s’appuyer sur les données clients, aider à préparer un rendez-vous et conduire l’utilisateur vers la bonne page du CRM.</p><p>Pour l’intégrer, il fallait le relier aux données et aux écrans déjà utilisés par l’équipe. J’ai vérifié ses réponses et son fonctionnement dans les parcours du CRM, avec la validation de mon tuteur.</p><h3>Outils utilisés</h3><p>PostgreSQL, Supabase et Prisma pour les données ; API Infomaniak pour l’assistant. J’ai aussi utilisé Claude Code pour explorer le dépôt et analyser le bug d’inscription, puis vérifié les changements dans l’application.</p></div>}
          <div className="modal-section"><h3>Captures du projet</h3><div className="modal-gallery">{capturesProjet.map((capture) => <figure key={capture.image}><Image src={capture.image} alt={capture.alt} width={capture.width} height={capture.height} sizes="(max-width: 720px) 100vw, 50vw" /><figcaption>{capture.legende}</figcaption></figure>)}</div></div>
          {projetOuvert.code && <div className="modal-section"><h3>Exemple de code PHP</h3><p>{projetOuvert.code.explication}</p><div className="code-window"><div>{projetOuvert.code.fichier}</div><pre><code>{projetOuvert.code.extrait}</code></pre></div></div>}
          {projetOuvert.id === "nexus-flow" && <div className="modal-section"><h3>Fiabiliser l’inscription</h3><p>J’ai rencontré un cas où le compte était créé dans le service d’authentification, mais où la création de l’espace client échouait ensuite. Avec mon tuteur, j’ai repris le parcours pour valider les informations, lier le compte à la bonne entreprise et nettoyer les éléments déjà créés en cas d’échec.</p><div className="code-window"><div>Parcours d’inscription · résumé du correctif</div><pre><code>{pseudoCodeInscription}</code></pre></div><ol className="modal-steps">{projetOuvert.etapesInscription?.map((etape) => <li key={etape}>{etape}</li>)}</ol></div>}
          <div className="modal-bottom"><span className="technology-line">{projetOuvert.technologies}</span><a className="button button-dark" href={projetOuvert.lien} target="_blank" rel="noreferrer">{projetOuvert.id === "afterish" ? "Aller sur le site" : "Ouvrir la connexion"}<span aria-hidden="true"> ↗</span></a></div>
        </section>
      </div>}

      {experienceOuverte && <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) setExperienceOuverte(null); }}>
        <section className="project-modal" role="dialog" aria-modal="true" aria-labelledby="experience-modal-title">
          <div className="modal-heading"><div><p className="card-meta">{experienceOuverte.entreprise} · {experienceOuverte.periode}</p><h2 id="experience-modal-title">{experienceOuverte.role}</h2></div><button className="modal-close" type="button" aria-label="Fermer les détails" onClick={() => setExperienceOuverte(null)}>×</button></div>
          <p className="modal-intro">{experienceOuverte.description}</p>
          <div className="modal-section"><h3>Missions réalisées</h3><ul>{experienceOuverte.missions.map((mission) => <li key={mission}>{mission}</li>)}</ul></div>
          <div className="modal-section"><h3>Captures des sites et outils</h3><div className="modal-gallery experience-detail-gallery">{experienceOuverte.captures.map((capture) => <figure key={capture.src}><div className="experience-detail-shot"><Image src={capture.src} alt={capture.alt} fill sizes="(max-width: 720px) 100vw, 50vw" /></div><figcaption>{capture.titre}{capture.url && <> · <a href={capture.url} target="_blank" rel="noreferrer">{"lienLabel" in capture ? capture.lienLabel : "Voir le site"} ↗</a></>}</figcaption></figure>)}</div></div>
          {"code" in experienceOuverte && experienceOuverte.code && <div className="modal-section"><h3>Code Python du stage</h3><p>Extraits des scripts conservés dans mes archives. Les fichiers téléchargeables reprennent les versions réalisées pendant le stage.</p>{experienceOuverte.code.map((source) => <div className="experience-code-item" key={source.fichier}><h4>{source.titre}</h4><p>{source.explication}</p><div className="code-window"><div>{source.fichier.split("/").pop()}</div><pre><code>{source.extrait}</code></pre></div><a className="button button-light code-download" href={source.fichier} download>{source.nomFichier}</a></div>)}</div>}
          <div className="modal-bottom experience-modal-bottom"><span className="technology-line">{experienceOuverte.technologies}</span><div className="experience-modal-actions">{experienceOuverte.captures.filter((capture) => capture.url).map((capture) => <a className="button button-dark" key={capture.src} href={capture.url} target="_blank" rel="noreferrer">{"lienLabel" in capture ? capture.lienLabel : "Voir le site"}<span aria-hidden="true"> ↗</span></a>)}</div></div>
        </section>
      </div>}
    </div>
  );
}
