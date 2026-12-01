/**
 * Replaceable hero photo.
 *
 * Add a real photograph at `public/images/profile.jpg` and the Home hero avatar
 * will display it automatically. Until then it shows a clean avatar icon.
 */
export const profileImage = '/images/profile.jpg';

export const profile = {
  name: 'Desire Chimtsitsi',
  titles: ['Software Developer', 'Cybersecurity Enthusiast'],
  bio: 'I build practical software solutions with careful attention to security, reliability and real user value. I enjoy turning ideas into secure digital experiences through clean engineering, thoughtful problem-solving and a security-first mindset across web, system and data-driven applications.',
  education: {
    degree: 'BSc Computer Science',
    institution: 'DMI–St. John the Baptist University, Mangochi Campus',
  },
  interests: [
    'Software engineering',
    'Secure application design',
    'Security monitoring',
    'Incident response',
    'Problem-solving',
  ],
  githubUrl: 'https://github.com/desire1515',
  linkedinUrl: 'https://www.linkedin.com/in/desire-chimtsitsi-6a9821301/',
};

/**
 * CV download slot.
 *
 * The Download CV button is rendered only when this is set to a real file path.
 * To enable it:
 *   1. Save the CV as `public/documents/Desire-Chimtsitsi-CV.pdf`
 *   2. Change `cvPath` to '/documents/Desire-Chimtsitsi-CV.pdf'
 *
 * It is intentionally null while no CV file exists.
 */
export const cvPath = null;
