import { experience } from '../data/profile';
import { filterValidItems, isValidValue } from '../utils/sanitize';

export default function Experience() {
  const validEntries = Array.isArray(experience)
    ? experience.filter(
        (item) => item && (isValidValue(item.role) || isValidValue(item.company))
      )
    : [];

  if (validEntries.length === 0) return null;

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 md:px-page-margin py-section md:py-section-lg border-t border-outline-variant"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
        {/* Left column: section heading */}
        <div className="lg:col-span-4 flex flex-col gap-gutter-sm">
          <h2
            id="experience-heading"
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance"
          >
            Career experience
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Roles and contributions across engineering and product design.
          </p>
        </div>

        {/* Right column: timeline list */}
        <div className="lg:col-span-8">
          <ol className="relative border-l border-outline-variant pl-6 sm:pl-8 flex flex-col gap-gutter-xl">
            {validEntries.map((item, index) => {
              const hasRole = isValidValue(item.role);
              const hasCompany = isValidValue(item.company);
              const hasPeriod = isValidValue(item.period);
              const isCurrent = hasPeriod && /present/i.test(item.period);
              const validPoints = filterValidItems(item.points);

              return (
                <li
                  key={`${item.role || 'role'}-${item.company || index}`}
                  className="relative"
                >
                  <span
                    className={`absolute -left-8 sm:-left-10 top-6 w-4 h-4 rounded-full border-4 border-surface ${
                      isCurrent ? 'bg-accent' : 'bg-primary'
                    }`}
                    aria-hidden="true"
                  />

                  <article className="bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-gutter-lg flex flex-col gap-gutter-sm">
                    <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                      <div className="flex flex-wrap items-center gap-gutter-sm">
                        {hasRole && (
                          <h3 className="font-headline text-headline-sm text-on-surface">
                            {item.role}
                          </h3>
                        )}
                        {isCurrent && (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-accent-container text-on-accent-container font-label">
                            <span
                              className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
                              aria-hidden="true"
                            />
                            <span className="text-label-sm">Current</span>
                          </span>
                        )}
                      </div>

                      {hasPeriod && (
                        <span className="font-label text-label-md text-on-surface-variant tabular-nums">
                          {item.period}
                        </span>
                      )}
                    </div>

                    {hasCompany && (
                      <p className="font-title text-title-md text-primary">
                        {item.company}
                      </p>
                    )}

                    {validPoints.length > 0 && (
                      <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-on-surface-variant text-pretty list-disc pl-5 marker:text-outline">
                        {validPoints.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    )}
                  </article>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}