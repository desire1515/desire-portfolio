import { Download, GraduationCap } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { cvPath, profile } from '../data/profile';

function ProfileCard() {
  return (
    <section className="profile-card reveal-card" aria-labelledby="profile-name">
      <div className="profile-content">
        <span className="kicker">Professional profile</span>
        <h1 id="profile-name">{profile.name}</h1>

        <p className="profile-titles">
          {profile.titles.map((title, index) => (
            <span key={title}>
              {index > 0 && <span className="profile-title-dot" aria-hidden="true" />}
              {title}
            </span>
          ))}
        </p>

        <p className="profile-bio">{profile.bio}</p>

        <div className="profile-education">
          <GraduationCap size={20} aria-hidden="true" />
          <div>
            <span className="detail-label">Education</span>
            <strong>{profile.education.degree}</strong>
            <span className="profile-institution">{profile.education.institution}</span>
          </div>
        </div>

        <span className="profile-mini-label">Technical interests</span>
        <div className="profile-interests">
          {profile.interests.map((interest) => (
            <span key={interest} className="skill-badge">
              {interest}
            </span>
          ))}
        </div>

        <div className="profile-actions">
          <a className="button secondary" href={profile.githubUrl} target="_blank" rel="noopener noreferrer">
            <FaGithub size={17} aria-hidden="true" focusable="false" />
            GitHub
          </a>
          <a className="button tertiary" href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer">
            <FaLinkedin size={17} aria-hidden="true" focusable="false" />
            LinkedIn
          </a>
          {cvPath && (
            <a className="button primary" href={cvPath} download>
              <Download size={17} aria-hidden="true" />
              Download CV
            </a>
          )}
        </div>
      </div>
    </section>
  );
}

export default ProfileCard;
