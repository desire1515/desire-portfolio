function CaseStudySection({ id, title, children, className = '' }) {
  return (
    <section id={id} className={`case-study-section reveal-card ${className}`.trim()}>
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export default CaseStudySection;
