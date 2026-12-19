import { contact } from '../data/profile';
import { isValidValue } from '../utils/sanitize';

function parseUrlPath(url) {
  try {
    const parsed = new URL(url);
    return parsed.pathname.replace(/\/$/, '');
  } catch {
    return '';
  }
}

function buildContactChannels() {
  if (!contact || typeof contact !== 'object') return [];

  const channels = [];

  if (isValidValue(contact.email)) {
    const email = contact.email.trim();
    channels.push({
      key: 'email',
      label: 'Email',
      subtitle: email,
      href: `mailto:${email}`,
      icon: 'mail',
      tone: 'primary',
      external: false,
    });
  }

  if (isValidValue(contact.linkedin)) {
    const url = contact.linkedin.trim();
    const path = parseUrlPath(url);
    channels.push({
      key: 'linkedin',
      label: 'LinkedIn',
      subtitle: path || 'Profile',
      href: url,
      icon: 'badge',
      tone: 'primary',
      external: true,
    });
  }

  if (isValidValue(contact.github)) {
    const url = contact.github.trim();
    const handle = parseUrlPath(url).replace(/^\//, '');
    channels.push({
      key: 'github',
      label: 'GitHub',
      subtitle: handle ? `@${handle}` : 'Profile',
      href: url,
      icon: 'code',
      tone: 'primary',
      external: true,
    });
  }

  if (isValidValue(contact.whatsapp)) {
    const url = contact.whatsapp.trim();
    channels.push({
      key: 'whatsapp',
      label: 'WhatsApp',
      subtitle: 'Direct message',
      href: url,
      icon: 'chat',
      tone: 'accent',
      external: true,
    });
  }

  return channels;
}

export default function Contact() {
  const channels = buildContactChannels();

  if (channels.length === 0) return null;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 md:px-page-margin py-section md:py-section-lg border-t border-outline-variant"
    >
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 sm:p-6 md:p-gutter-xl flex flex-col gap-gutter-md sm:gap-gutter-xl min-w-0">
        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <h2
            id="contact-heading"
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance"
          >
            Contact
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Open to data engineering, fullstack, and mobile development opportunities. Reach out through any channel below.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-sm sm:gap-gutter-md">
          {channels.map((item) => {
            const isAccent = item.tone === 'accent';

            return (
              <a
                key={item.key}
                href={item.href}
                title={item.subtitle}
                {...(item.external
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
                className="bg-surface border border-outline-variant rounded-lg p-3.5 sm:p-gutter-lg flex items-center gap-3 sm:gap-gutter-md hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change min-w-0"
              >
                <span
                  className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center shrink-0 ${
                    isAccent
                      ? 'bg-accent-container text-on-accent-container'
                      : 'bg-primary-container text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    {item.icon}
                  </span>
                </span>

                <div className="flex flex-col min-w-0 flex-1">
                  <span className="font-title text-title-md text-on-surface">
                    {item.label}
                  </span>
                  <span className="font-body text-body-sm text-on-surface-variant truncate">
                    {item.subtitle}
                  </span>
                </div>

                <span
                  className="material-symbols-outlined text-body-md text-outline shrink-0 sm:hidden"
                  aria-hidden="true"
                >
                  chevron_right
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}