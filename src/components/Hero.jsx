import { useState } from 'react';
import { profile } from '../data/profile';
import { filterValidItems, isValidValue } from '../utils/sanitize';

export default function Hero() {
  const [photoError, setPhotoError] = useState(false);

  const validRoles = filterValidItems(profile.roles);
  const hasName = isValidValue(profile.name);
  const hasIntro = isValidValue(profile.intro);
  const hasPhoto = isValidValue(profile.photo);
  const hasCv = isValidValue(profile.cv);

  return (
    <section
      aria-labelledby="hero-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 md:px-page-margin pt-10 sm:pt-12 md:pt-16 pb-10 md:pb-14"
    >
      <div
        className={
          hasPhoto
            ? 'grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center'
            : 'max-w-3xl mx-auto flex flex-col items-center text-center'
        }
      >
        {/* Content column */}
        <div
          className={
            hasPhoto
              ? 'lg:col-span-8 flex flex-col gap-gutter-md sm:gap-gutter-lg'
              : 'w-full flex flex-col items-center gap-gutter-md sm:gap-gutter-lg'
          }
        >
          {validRoles.length > 0 && (
            <div
              className={`flex flex-wrap items-center gap-gutter-sm ${
                hasPhoto ? 'justify-start' : 'justify-center'
              }`}
              role="list"
              aria-label="Roles"
            >
              {validRoles.map((role, index) => (
                <span
                  key={role}
                  role="listitem"
                  className={
                    index === 0
                      ? 'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-primary-container text-on-primary-container font-label'
                      : 'inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant text-on-surface font-label'
                  }
                >
                  <span className="text-label-md">{role}</span>
                </span>
              ))}
            </div>
          )}

          {hasName && (
            <h1
              id="hero-heading"
              className="font-display text-display-lg-mobile md:text-display-lg text-on-surface text-balance"
            >
              Hi, I&apos;m {profile.name}
            </h1>
          )}

          {hasIntro && (
            <p
              className={`font-body text-body-md sm:text-body-lg text-on-surface-variant text-pretty ${
                hasPhoto ? 'max-w-prose' : 'max-w-2xl'
              }`}
            >
              {profile.intro}
            </p>
          )}

          <div
            className={`flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-sm sm:gap-gutter-md w-full sm:w-auto pt-1 sm:pt-2 ${
              hasPhoto ? 'sm:justify-start' : 'sm:justify-center'
            }`}
          >
            <a
              href="#projects"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-primary text-on-primary font-label hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-opacity duration-state-change ease-state-change"
            >
              <span className="text-label-lg">View projects</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_downward
              </span>
            </a>

            {hasCv && (
              <a
                href={profile.cv}
                download
                className="w-full sm:w-auto inline-flex items-center justify-center gap-gutter-sm px-6 py-3 rounded-full bg-surface-container-lowest text-on-surface border border-outline-variant font-label hover:bg-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"
              >
                <span className="material-symbols-outlined text-body-md text-primary" aria-hidden="true">
                  download
                </span>
                <span className="text-label-lg">Download CV</span>
              </a>
            )}
          </div>
        </div>

        {/* Optional profile photo column (hidden when profile.photo is empty) */}
        {hasPhoto && (
          <div className="lg:col-span-4 flex justify-center lg:justify-end">
            <div className="w-full max-w-sm bg-surface-container-lowest border border-outline-variant rounded-xl p-3 shadow-sm">
              <div className="aspect-[4/5] w-full rounded-lg overflow-hidden bg-surface-container-low border border-outline-variant flex items-center justify-center">
                {!photoError ? (
                  <img
                    src={profile.photo}
                    alt={hasName ? `Portrait of ${profile.name}` : 'Profile portrait'}
                    onError={() => setPhotoError(true)}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center gap-gutter-sm p-6 text-center text-on-surface-variant">
                    <span className="w-14 h-14 rounded-full bg-primary-container text-primary flex items-center justify-center">
                      <span className="material-symbols-outlined text-headline-md" aria-hidden="true">
                        person
                      </span>
                    </span>
                    <span className="font-label text-label-md">Photo placeholder</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}