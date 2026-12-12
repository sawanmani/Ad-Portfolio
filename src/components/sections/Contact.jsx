import { useState } from 'react';
import { contact, socials, profile } from '../../data/content.js';
import Reveal from '../Reveal.jsx';
import SectionHead from '../SectionHead.jsx';
import MagneticButton from '../ui/MagneticButton.jsx';
import {
  Mail,
  Github,
  Linkedin,
  ArrowUpRight,
  Copy,
  Check,
} from '../ui/Icons.jsx';

const SOCIALS = [
  { label: 'Email', href: socials.email, Icon: Mail },
  { label: 'GitHub', href: socials.github, Icon: Github },
  { label: 'LinkedIn', href: socials.linkedin, Icon: Linkedin },
];

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.emailLabel);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      /* Clipboard blocked — the mailto link above still works. */
    }
  };

  return (
    <section className="section" id="contact" aria-label="Contact">
      <div className="container">
        <SectionHead
          index="06"
          eyebrow="Contact"
          title="Let's build something"
          accent="together."
        />

        <Reveal as="div" className="contact__box glass grad-border">
          <div className="contact__head">
            <span className="dot" aria-hidden="true" />
            <span className="label">{profile.status}</span>
          </div>

          <a className="contact__mail" href={socials.email}>
            {contact.emailLabel}
            <ArrowUpRight size={30} />
          </a>

          <p className="contact__sub">{contact.sub}</p>

          <div className="contact__actions">
            <button
              type="button"
              className={`btn btn--ghost contact__copy${copied ? ' is-copied' : ''}`}
              onClick={copyEmail}
            >
              {copied ? <Check size={16} /> : <Copy size={16} />}
              {copied ? contact.copiedLabel : contact.copyLabel}
            </button>

            <ul className="contact__links">
              {SOCIALS.map(({ label, href, Icon }) => (
                <li key={label}>
                  <MagneticButton
                    className="btn btn--ghost contact__icon"
                    href={href}
                    target={href.startsWith('mailto') ? undefined : '_blank'}
                    rel="noreferrer"
                    strength={0.5}
                    aria-label={label}
                  >
                    <Icon />
                    {label}
                  </MagneticButton>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
