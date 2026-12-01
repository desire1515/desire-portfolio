function scrollToSection(sectionId) {
  const element = document.getElementById(sectionId);
  if (!element) {
    return;
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  element.scrollIntoView({
    behavior: prefersReducedMotion ? 'auto' : 'smooth',
    block: 'start',
  });
}

function CaseStudyNav({ sections }) {
  if (!Array.isArray(sections) || sections.length === 0) {
    return null;
  }

  return (
    <nav className="case-study-nav" aria-label="Case study sections">
      <span className="case-study-nav-title">On this page</span>
      <ul>
        {sections.map((section) => (
          <li key={section.id}>
            <button
              type="button"
              className="case-study-nav-link"
              onClick={() => scrollToSection(section.id)}
            >
              {section.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default CaseStudyNav;
