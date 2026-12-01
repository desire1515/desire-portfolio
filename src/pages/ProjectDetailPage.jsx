import { Link, useParams } from 'react-router-dom';
import CaseStudyGallery from '../components/CaseStudyGallery';
import CaseStudyNav from '../components/CaseStudyNav';
import CaseStudySection from '../components/CaseStudySection';
import ProjectActions from '../components/ProjectActions';
import ProjectImage from '../components/ProjectImage';
import { getCaseStudy, getCaseStudyScreenshots } from '../data/caseStudies';
import { getProjectCategories, projects } from '../data/projects';

const sectionDefinitions = [
  { id: 'overview', label: 'Overview' },
  { id: 'problem', label: 'Problem statement' },
  { id: 'objectives', label: 'Objectives' },
  { id: 'role', label: 'Role & contributions' },
  { id: 'technologies', label: 'Technologies' },
  { id: 'architecture', label: 'Architecture & workflow' },
  { id: 'features', label: 'Key features' },
  { id: 'screenshots', label: 'Screenshots & demonstration' },
  { id: 'challenges', label: 'Challenges & solutions' },
  { id: 'testing', label: 'Testing & results' },
  { id: 'limitations', label: 'Limitations' },
  { id: 'future', label: 'Future improvements' },
  { id: 'links', label: 'Project links' },
];

function statusClass(status) {
  return `case-study-status case-study-status--${status.toLowerCase()}`;
}

function DetailFallback({ project, screenshots, categories, technologies, features }) {
  return (
    <section className="container section-spacing project-detail-page">
      <Link to="/projects" className="project-detail-back">← All projects</Link>

      <div className={`project-detail-layout ${screenshots.length > 0 ? 'project-detail-layout--with-gallery' : ''}`}>
        {screenshots.length === 0 && <ProjectImage project={project} className="project-detail-thumb" />}

        <div className="project-detail-summary reveal-card">
          <span className="kicker">{categories.join(' / ') || 'Project'}</span>
          <h1>{project.title}</h1>
          {project.status && <span className="project-detail-status">{project.status}</span>}
          <p>{project.description}</p>
          <ProjectActions project={project} showDetails={false} className="project-detail-actions" />
        </div>
      </div>

      {screenshots.length > 0 && (
        <section className="project-detail-section project-screenshot-gallery">
          <h2>Application Screenshots</h2>
          <div className="project-screenshot-grid">
            {screenshots.map((screenshot) => (
              <figure className="project-screenshot-card" key={screenshot.label}>
                <ProjectImage
                  project={{ ...project, image: screenshot.image }}
                  alt={`${project.title} ${screenshot.label.toLowerCase()} screenshot`}
                  className="project-screenshot-thumb"
                />
                <figcaption>{screenshot.label}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      <div className="project-detail-sections">
        <section className="project-detail-section reveal-card">
          <h2>Problem being solved</h2>
          <p>{project.problem || project.description}</p>
        </section>

        <section className="project-detail-section reveal-card">
          <h2>Project overview</h2>
          <p>{project.description}</p>
        </section>

        {features.length > 0 && (
          <section className="project-detail-section reveal-card">
            <h2>Main features</h2>
            <ul>
              {features.map((feature) => <li key={feature}>{feature}</li>)}
            </ul>
          </section>
        )}

        {technologies.length > 0 && (
          <section className="project-detail-section reveal-card">
            <h2>Technologies</h2>
            <div className="tech-stack">
              {technologies.map((technology) => (
                <span key={`${project.id}-${technology}`} className="tech-pill">{technology}</span>
              ))}
            </div>
          </section>
        )}
      </div>
    </section>
  );
}

function ProjectDetailPage() {
  const { projectId } = useParams();
  const project = projects.find((item) => item.id === projectId);

  if (!project) {
    return (
      <section className="container section-spacing" role="status">
        <h1>Project not found</h1>
        <Link to="/projects" className="button primary">Browse all projects</Link>
      </section>
    );
  }

  const categories = getProjectCategories(project);
  const technologies = Array.isArray(project.technologies) ? project.technologies : [];
  const features = Array.isArray(project.features) ? project.features : [];
  const caseStudy = getCaseStudy(project.id);
  const screenshots = getCaseStudyScreenshots(project, caseStudy);

  if (!caseStudy) {
    return (
      <DetailFallback
        project={project}
        screenshots={screenshots}
        categories={categories}
        technologies={technologies}
        features={features}
      />
    );
  }

  const sections = sectionDefinitions.filter(
    (section) => section.id !== 'screenshots' || screenshots.length > 0 || caseStudy.screenshotsNote,
  );
  const heroImage = project.image || screenshots[0]?.image || null;
  const hasLinks = Boolean(project.github || project.demo || project.docs);

  return (
    <article className="container section-spacing case-study-page">
      <div className="case-study-topbar">
        <Link to="/projects" className="project-detail-back">← All projects</Link>
        <span className="case-study-topbar-note">Project case study</span>
      </div>

      <header className={`case-study-hero ${heroImage ? '' : 'case-study-hero--text-only'}`.trim()}>
        <div className="case-study-hero-body">
          <span className="kicker">{categories.join(' / ') || 'Project'}</span>
          <h1>{project.title}</h1>
          <div className="case-study-hero-meta">
            {project.status && <span className="project-detail-status">{project.status}</span>}
            {caseStudy.roleLabel && <span className="case-study-role">{caseStudy.roleLabel}</span>}
          </div>
          {caseStudy.tagline && <p className="case-study-tagline">{caseStudy.tagline}</p>}
          <ProjectActions project={project} showDetails={false} className="project-detail-actions" />
        </div>

        {heroImage && (
          <div className="case-study-hero-media">
            <ProjectImage
              project={{ ...project, image: heroImage }}
              alt={`${project.title} representative screenshot`}
              className="case-study-hero-thumb"
            />
          </div>
        )}
      </header>

      <dl className="case-study-facts">
        <div>
          <dt>Project type</dt>
          <dd>{caseStudy.projectType}</dd>
        </div>
        <div>
          <dt>Role</dt>
          <dd>{caseStudy.roleLabel}</dd>
        </div>
        <div>
          <dt>Status</dt>
          <dd>{project.status}</dd>
        </div>
        <div>
          <dt>Primary focus</dt>
          <dd>{categories.join(' · ')}</dd>
        </div>
      </dl>

      <div className="case-study-layout">
        <aside className="case-study-sidebar">
          <CaseStudyNav sections={sections} />
        </aside>

        <div className="case-study-content">
          <CaseStudySection id="overview" title="Overview">
            {caseStudy.overview.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </CaseStudySection>

          <CaseStudySection id="problem" title="Problem statement">
            {caseStudy.problem.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </CaseStudySection>

          <CaseStudySection id="objectives" title="Objectives">
            <ul className="case-study-list">
              {caseStudy.objectives.map((objective) => <li key={objective}>{objective}</li>)}
            </ul>
          </CaseStudySection>

          <CaseStudySection id="role" title="Role & contributions">
            <p>{caseStudy.role.summary}</p>
            <h3>Contributions</h3>
            <ul className="case-study-list">
              {caseStudy.role.contributions.map((contribution) => (
                <li key={contribution}>{contribution}</li>
              ))}
            </ul>
          </CaseStudySection>

          <CaseStudySection id="technologies" title="Technologies">
            <div className="tech-stack">
              {caseStudy.technologies.map((technology) => (
                <span key={`${project.id}-case-${technology}`} className="tech-pill">{technology}</span>
              ))}
            </div>
            {caseStudy.technologyNote && <p className="case-study-note">{caseStudy.technologyNote}</p>}
          </CaseStudySection>

          <CaseStudySection id="architecture" title="Architecture & workflow">
            <p>{caseStudy.architecture.summary}</p>
            <div className="case-study-layer-grid">
              {caseStudy.architecture.layers.map((layer) => (
                <div className="case-study-layer" key={layer.title}>
                  <h3>{layer.title}</h3>
                  <p>{layer.detail}</p>
                </div>
              ))}
            </div>
            <h3>Workflow</h3>
            <ol className="case-study-workflow">
              {caseStudy.architecture.workflow.map((step) => (
                <li key={step.title}>
                  <span className="case-study-step-title">{step.title}</span>
                  <span className="case-study-step-detail">{step.description}</span>
                </li>
              ))}
            </ol>
          </CaseStudySection>

          <CaseStudySection id="features" title="Key features">
            <div className="case-study-feature-grid">
              {caseStudy.features.map((feature) => (
                <div className="case-study-feature" key={feature.title}>
                  <div className="case-study-feature-head">
                    <h3>{feature.title}</h3>
                    <span className={statusClass(feature.status)}>{feature.status}</span>
                  </div>
                  <p>{feature.detail}</p>
                </div>
              ))}
            </div>
          </CaseStudySection>

          {sections.some((section) => section.id === 'screenshots') && (
            <CaseStudySection id="screenshots" title="Screenshots & demonstration">
              {screenshots.length > 0 ? (
                <CaseStudyGallery project={project} screenshots={screenshots} />
              ) : (
                <p>{caseStudy.screenshotsNote}</p>
              )}
              {screenshots.length === 0 && project.demo && (
                <a className="button primary case-study-demo-link" href={project.demo} target="_blank" rel="noreferrer noopener">
                  Open live demonstration
                </a>
              )}
            </CaseStudySection>
          )}

          <CaseStudySection id="challenges" title="Challenges & solutions">
            <div className="case-study-challenge-list">
              {caseStudy.challenges.map((challenge) => (
                <div className="case-study-challenge" key={challenge.title}>
                  <h3>{challenge.title}</h3>
                  <p>{challenge.detail}</p>
                </div>
              ))}
            </div>
          </CaseStudySection>

          <CaseStudySection id="testing" title="Testing & results">
            <p>{caseStudy.testing.summary}</p>
            <dl className="case-study-results">
              {caseStudy.testing.results.map((result) => (
                <div key={result.label}>
                  <dt>{result.label}</dt>
                  <dd>{result.result}</dd>
                </div>
              ))}
            </dl>
            {caseStudy.testing.note && <p className="case-study-note">{caseStudy.testing.note}</p>}
          </CaseStudySection>

          <CaseStudySection id="limitations" title="Limitations">
            <ul className="case-study-list">
              {caseStudy.limitations.map((limitation) => <li key={limitation}>{limitation}</li>)}
            </ul>
          </CaseStudySection>

          <CaseStudySection id="future" title="Future improvements">
            <ul className="case-study-list">
              {caseStudy.future.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </CaseStudySection>

          <CaseStudySection id="links" title="Project links">
            {hasLinks ? (
              <ProjectActions project={project} showDetails={false} />
            ) : null}
            {caseStudy.linksNote && <p className="case-study-note">{caseStudy.linksNote}</p>}
            {hasLinks && (
              <p className="case-study-note">
                Repository and demonstration links open in a new tab. Status labels reflect the current
                implementation, not a production deployment claim.
              </p>
            )}
          </CaseStudySection>
        </div>
      </div>

      <div className="case-study-footer">
        <Link to="/projects" className="button primary">Browse all projects</Link>
        <Link to="/about" className="button ghost">About me</Link>
      </div>
    </article>
  );
}

export default ProjectDetailPage;
