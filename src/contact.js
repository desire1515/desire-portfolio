export const contactEmail = import.meta.env.VITE_CONTACT_EMAIL?.trim() || null;

export const contactFallbackMessage = 'Email contact is not configured yet.';

const defaultPortfolioEmail = 'desirechimtsitsi14@gmail.com';
const portfolioInquirySubject = 'Portfolio Inquiry';

export const portfolioEmail = contactEmail || defaultPortfolioEmail;

export const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(portfolioEmail)}&su=${encodeURIComponent(portfolioInquirySubject)}`;

export const mailtoContactUrl = `mailto:${portfolioEmail}?subject=${encodeURIComponent(portfolioInquirySubject)}`;
