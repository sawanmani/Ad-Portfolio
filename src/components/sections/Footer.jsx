import { footer, socials, profile } from '../../data/content.js';
import { Github, Linkedin, Mail } from '../ui/Icons.jsx';

const LINKS = [
  { label: 'GitHub', href: socials.github, Icon: Github },
  { label: 'LinkedIn', href: socials.linkedin, Icon: Linkedin },
  { label: 'Email', href: socials.email, Icon: Mail },
];

// Closing band: brand + socials + back-to-top, with an outlined wordmark
// stretched along the bottom as a sign-off (decorative, hidden from AT).
export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__brand">
            <span className="footer__mark">{profile.wordmark}</span>
            <span className="label">{footer.note}</span>
          </div>

          <ul className="footer__links">
            {LINKS.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  title={label}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel="noreferrer"
                >
                  <Icon size={16} />
                </a>
              </li>
            ))}
          </ul>

          <a className="footer__back" href="#top">
            {footer.backToTop}
          </a>
        </div>

        <p className="footer__mega" aria-hidden="true">
          {profile.wordmark}
        </p>
      </div>
    </footer>
  );
}
