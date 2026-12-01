import { useEffect, useMemo, useState } from 'react';

const CODE = `const developer = {
  name: "Desire Chimtsitsi",
  field: "Computer Science",
  roles: [
    "Software Developer",
    "Web Developer",
    "Cybersecurity Enthusiast",
    "Blockchain Technology Enthusiast"
  ],
  interests: [
    "Web Development",
    "Cybersecurity",
    "Blockchain Technology",
    "Software Engineering"
  ],
  motto:
    "Building Secure Digital Experiences"
};`;

const TOKEN_PATTERN =
  /("(?:[^"\\]|\\.)*")|\b(const)\b|([A-Za-z_$][\w$]*)(?=\s*:)|([{}[\],:])|(\s+)|([A-Za-z_$][\w$]*)|([\s\S])/g;

function tokenize(source) {
  const tokens = [];
  TOKEN_PATTERN.lastIndex = 0;
  let match = TOKEN_PATTERN.exec(source);

  while (match) {
    let type = 'plain';
    if (match[1]) {
      type = 'string';
    } else if (match[2]) {
      type = 'keyword';
    } else if (match[3]) {
      type = 'property';
    } else if (match[4]) {
      type = 'punct';
    }

    const previous = tokens[tokens.length - 1];
    if (previous && previous.type === type) {
      previous.text += match[0];
    } else {
      tokens.push({ type, text: match[0] });
    }

    match = TOKEN_PATTERN.exec(source);
  }

  return tokens;
}

const TOKENS = tokenize(CODE);
const TOTAL_CHARACTERS = CODE.length;
const TYPING_SPEED = 55;
const PAUSE_MS = 4500;
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const ACCESSIBLE_SUMMARY =
  'Animated code editor showing a developer profile. Name: Desire Chimtsitsi. Field: Computer Science. Roles: Software Developer, Web Developer, Cybersecurity Enthusiast, Blockchain Technology Enthusiast. Interests: Web Development, Cybersecurity, Blockchain Technology, Software Engineering. Motto: Building Secure Digital Experiences.';

function getPrefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia(REDUCED_MOTION_QUERY).matches
  );
}

function DeveloperCode() {
  const [reducedMotion, setReducedMotion] = useState(getPrefersReducedMotion);
  const [visibleCharacters, setVisibleCharacters] = useState(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    const handleChange = (event) => {
      setReducedMotion(event.matches);
      if (!event.matches) {
        setVisibleCharacters(0);
      }
    };

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      return undefined;
    }

    let frame = 0;
    let typingStart = null;
    let phase = 'typing';
    let pauseUntil = 0;

    const step = (now) => {
      if (typingStart === null) {
        typingStart = now;
      }

      if (phase === 'typing') {
        const typed = Math.min(
          TOTAL_CHARACTERS,
          Math.floor(((now - typingStart) / 1000) * TYPING_SPEED),
        );
        setVisibleCharacters(typed);

        if (typed >= TOTAL_CHARACTERS) {
          phase = 'pausing';
          pauseUntil = now + PAUSE_MS;
        }
      } else if (now >= pauseUntil) {
        phase = 'typing';
        typingStart = now;
        setVisibleCharacters(0);
      }

      frame = window.requestAnimationFrame(step);
    };

    frame = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frame);
  }, [reducedMotion]);

  const displayedCharacters = reducedMotion
    ? TOTAL_CHARACTERS
    : visibleCharacters;

  const renderedTokens = useMemo(() => {
    let remaining = displayedCharacters;
    const output = [];

    for (const [index, token] of TOKENS.entries()) {
      if (remaining <= 0) {
        break;
      }

      const text = token.text.slice(0, remaining);
      remaining -= token.text.length;

      if (!text) {
        continue;
      }

      output.push(
        <span
          key={index}
          className={
            token.type === 'plain'
              ? undefined
              : `code-token code-token--${token.type}`
          }
        >
          {text}
        </span>,
      );
    }

    return output;
  }, [displayedCharacters]);

  return (
    <pre className="developer-code" role="img" aria-label={ACCESSIBLE_SUMMARY}>
      {renderedTokens}
      {!reducedMotion && <span className="code-cursor" aria-hidden="true" />}
    </pre>
  );
}

export default DeveloperCode;
