import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import ProjectImage from './ProjectImage';
import { getProjectImageSrc } from '../utils/projectImage';

function CaseStudyGallery({ project, screenshots }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const closeButtonRef = useRef(null);
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);
  const isOpen = activeIndex !== null;
  const screenshotCount = Array.isArray(screenshots) ? screenshots.length : 0;

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const showPrevious = () => {
      setActiveIndex((current) => (current === null ? current : (current - 1 + screenshotCount) % screenshotCount));
    };
    const showNext = () => {
      setActiveIndex((current) => (current === null ? current : (current + 1) % screenshotCount));
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setActiveIndex(null);
        return;
      }

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showPrevious();
        return;
      }

      if (event.key === 'ArrowRight') {
        event.preventDefault();
        showNext();
        return;
      }

      if (event.key === 'Tab' && dialogRef.current) {
        const focusable = Array.from(
          dialogRef.current.querySelectorAll('button:not([disabled]):not([tabindex="-1"])'),
        );
        if (focusable.length === 0) {
          return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
      if (triggerRef.current && document.contains(triggerRef.current)) {
        triggerRef.current.focus();
      }
    };
  }, [isOpen, screenshotCount]);

  if (!Array.isArray(screenshots) || screenshots.length === 0) {
    return null;
  }

  const activeScreenshot = activeIndex === null ? null : screenshots[activeIndex];
  const activeSrc = activeScreenshot ? getProjectImageSrc(activeScreenshot.image) : null;

  const openScreenshot = (event, index) => {
    triggerRef.current = event.currentTarget;
    setActiveIndex(index);
  };

  const showPrevious = () => {
    setActiveIndex((current) => (current === null ? current : (current - 1 + screenshots.length) % screenshots.length));
  };

  const showNext = () => {
    setActiveIndex((current) => (current === null ? current : (current + 1) % screenshots.length));
  };

  return (
    <>
      <div className="case-study-gallery">
        {screenshots.map((screenshot, index) => (
          <figure className="case-study-figure" key={`${project.id}-${screenshot.label}`}>
            <div className="case-study-figure-media">
              <ProjectImage
                project={{ ...project, image: screenshot.image }}
                alt={`${project.title} — ${screenshot.label}`}
                className="case-study-figure-thumb"
              />
              <button
                type="button"
                className="case-study-figure-open"
                onClick={(event) => openScreenshot(event, index)}
                aria-label={`View full-size screenshot: ${project.title} — ${screenshot.label}`}
              >
                <span className="case-study-figure-zoom" aria-hidden="true">
                  <Maximize2 size={14} />
                  View full size
                </span>
              </button>
            </div>
            <figcaption>
              <span className="case-study-figure-label">{screenshot.label}</span>
              {screenshot.caption && <span className="case-study-figure-caption">{screenshot.caption}</span>}
            </figcaption>
          </figure>
        ))}
      </div>

      {activeScreenshot && activeSrc && (
        <div
          className="screenshot-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} screenshot viewer`}
          ref={dialogRef}
        >
          <button
            type="button"
            className="screenshot-lightbox-backdrop"
            aria-label="Close screenshot viewer"
            tabIndex={-1}
            onClick={() => setActiveIndex(null)}
          />

          <div className="screenshot-lightbox-panel">
            <div className="screenshot-lightbox-bar">
              <span className="screenshot-lightbox-title">
                {project.title} — {activeScreenshot.label}
              </span>
              <button
                ref={closeButtonRef}
                type="button"
                className="screenshot-lightbox-close"
                aria-label="Close screenshot viewer"
                onClick={() => setActiveIndex(null)}
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>

            <div className="screenshot-lightbox-scroll">
              <img
                className="screenshot-lightbox-image"
                src={activeSrc}
                alt={`${project.title} — ${activeScreenshot.label}`}
              />
            </div>

            <div className="screenshot-lightbox-nav">
              {screenshots.length > 1 && (
                <button
                  type="button"
                  className="screenshot-lightbox-step"
                  aria-label="Previous screenshot"
                  onClick={showPrevious}
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </button>
              )}
              <span className="screenshot-lightbox-count">
                {activeIndex + 1} / {screenshots.length}
              </span>
              {screenshots.length > 1 && (
                <button
                  type="button"
                  className="screenshot-lightbox-step"
                  aria-label="Next screenshot"
                  onClick={showNext}
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default CaseStudyGallery;
