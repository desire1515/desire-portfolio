import { MapPin, Shield, Sparkles } from 'lucide-react';
import ProfileCard from '../components/ProfileCard';
import { mailtoContactUrl, portfolioEmail } from '../contact';

const skills = {
  Programming: ['Python', 'JavaScript', 'Java', 'C'],
  Frontend: ['HTML', 'CSS', 'React'],
  Backend: ['Flask', 'PHP'],
  Database: ['MySQL', 'SQLite', 'Firebase'],
  Cybersecurity: ['Security monitoring', 'Incident response', 'Network security', 'Access control'],
  Tools: ['Git', 'GitHub', 'VS Code', 'Wireshark'],
};

function AboutPage() {
  return (
    <section className="container section-spacing about-page">
      <ProfileCard />

      <div className="about-grid">
        <div className="info-panel reveal-card">
          <div className="info-header">
            <Sparkles size={18} />
            <h2>Software development interests</h2>
          </div>
          <p>
            I enjoy developing dependable products that balance performance, maintainability and elegant user experience. I like working across the stack to turn concepts into reliable digital experiences.
          </p>
        </div>

        <div className="info-panel reveal-card">
          <div className="info-header">
            <Shield size={18} />
            <h2>Cybersecurity interests</h2>
          </div>
          <p>
            My cybersecurity interests include monitoring, incident response, digital forensics support, access control and assessing systems for weaknesses in a controlled environment.
          </p>
        </div>
      </div>

      <div className="skill-section reveal-card">
        <div className="section-header left-aligned">
          <span className="kicker">Capabilities</span>
          <h2>Technical skills</h2>
        </div>

        <div className="skills-groups">
          {Object.entries(skills).map(([group, values]) => (
            <div key={group} className="skills-group">
              <h3>{group}</h3>
              <div className="skill-badges">
                {values.map((value) => (
                  <span key={value} className="skill-badge">
                    {value}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="about-details reveal-card">
        <div className="detail-item">
          <MapPin size={18} />
          <div>
            <span className="detail-label">Location</span>
            <strong>Malawi</strong>
          </div>
        </div>

        <div className="detail-item">
          <Sparkles size={18} />
          <div>
            <span className="detail-label">Email</span>
            <a href={mailtoContactUrl}>{portfolioEmail}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AboutPage;
