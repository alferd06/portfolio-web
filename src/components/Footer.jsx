import { profile } from '../data/profile';
import { filterValidItems, isValidValue } from '../utils/sanitize';

export default function Footer() {
  const hasName = isValidValue(profile.name);
  const validRoles = filterValidItems(profile.roles);

  return (
    <footer className="max-w-6xl w-full mx-auto px-4 sm:px-6 md:px-page-margin py-8 border-t border-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-gutter-md">
      <div className="flex flex-wrap items-center gap-gutter-sm font-body text-body-sm text-on-surface-variant">
        {hasName && <span className="text-on-surface font-medium">{profile.name}</span>}
        {hasName && validRoles.length > 0 && <span aria-hidden="true">·</span>}
        {validRoles.length > 0 && <span>{validRoles.join(' · ')}</span>}
      </div>

      <a
        href="#top"
        className="inline-flex items-center gap-1 font-label text-label-sm text-on-surface-variant hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 rounded-full transition-colors duration-state-change ease-state-change"
      >
        <span>Back to top</span>
        <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
          arrow_upward
        </span>
      </a>
    </footer>
  );
}