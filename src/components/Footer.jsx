import { personalInfo } from "../data/constants";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="footer">
      <div className="footer-inner">
        <span className="footer-logo">
          Prabesh Kattel<span className="footer-dot">.</span>
        </span>

        <p className="footer-copy">© {year} Prabesh Kattel. All rights reserved.</p>

        <div className="footer-links">
          {[
            { label: "GitHub", href: personalInfo.github },
            { label: "LinkedIn", href: personalInfo.linkedin },
            { label: "Email", href: `mailto:${personalInfo.email}` },
          ].map(({ label, href }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("mailto") ? "_self" : "_blank"}
              rel="noopener noreferrer"
              className="footer-link"
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
