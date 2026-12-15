import { skills } from '../data/profile';
import { filterValidItems, isValidValue } from '../utils/sanitize';

const CATEGORY_META = {
  'Data & ML': { icon: 'hub', tone: 'primary' },
  Web: { icon: 'language', tone: 'primary' },
  Mobile: { icon: 'smartphone', tone: 'primary' },
  IoT: { icon: 'memory', tone: 'accent' },
};

export default function Skills() {
  const categories = useMemoSkills();

  if (categories.length === 0) return null;

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 md:px-page-margin py-section md:py-section-lg border-t border-outline-variant"
    >
      <div className="flex flex-col gap-gutter-sm mb-10 max-w-2xl">
        <h2
          id="skills-heading"
          className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance"
        >
          Skills
        </h2>
        <p className="font-body text-body-md text-on-surface-variant text-pretty">
          Core tools and frameworks grouped across data pipelines, web engineering, mobile apps, and hardware.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
        {categories.map((category) => {
          const isAccent = category.tone === 'accent';

          return (
            <article
              key={category.name}
              className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-gutter-lg flex flex-col gap-gutter-md"
            >
              <div className="flex items-center gap-gutter-sm">
                <span
                  className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
                    isAccent
                      ? 'bg-accent-container text-on-accent-container'
                      : 'bg-primary-container text-primary'
                  }`}
                >
                  <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
                    {category.icon}
                  </span>
                </span>
                <h3 className="font-headline text-headline-sm text-on-surface">
                  {category.name}
                </h3>
              </div>

              <ul className="flex flex-wrap gap-gutter-sm" aria-label={`${category.name} skills`}>
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="font-label text-label-sm bg-surface-container-low text-on-surface px-3 py-1.5 rounded-full"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function useMemoSkills() {
  if (!skills || typeof skills !== 'object') return [];

  return Object.entries(skills)
    .filter(([categoryName]) => isValidValue(categoryName))
    .map(([categoryName, rawItems]) => {
      const validItems = filterValidItems(rawItems);
      const meta = CATEGORY_META[categoryName] || { icon: 'build', tone: 'primary' };

      return {
        name: categoryName,
        items: validItems,
        icon: meta.icon,
        tone: meta.tone,
      };
    })
    .filter((category) => category.items.length > 0);
}