'use client';

import { useEffect, useState } from 'react';
import { profile } from '../data/profile';
import { filterValidItems, isValidValue } from '../utils/sanitize';
import HeroMascot from './HeroMascot';

export default function Hero() {
  const [activeRole, setActiveRole] = useState(0);
  const [rolesPaused, setRolesPaused] = useState(false);

  const validRoles = filterValidItems(profile.roles);
  const roleCount = validRoles.length;
  const hasName = isValidValue(profile.name);
  const hasIntro = isValidValue(profile.intro);
  const hasCv = isValidValue(profile.cv);

  // Highlight moves through the roles one by one; stops on hover or reduced motion
  useEffect(() => {
    if (roleCount < 2 || rolesPaused) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setInterval(() => setActiveRole((i) => (i + 1) % roleCount), 2600);
    return () => clearInterval(id);
  }, [roleCount, rolesPaused]);

  return (
    <section aria-labelledby="hero-heading" className="relative">
      {/*
        Below lg the mascot stands under the text, so pb-56 / md:pb-64 reserve its strip
        (same height as the HeroMascot className below). On lg it stands beside the text.
      */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 md:px-page-margin pt-10 sm:pt-12 md:pt-16 pb-56 md:pb-64 lg:pb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center lg:min-h-[26rem]">
          {/* Content column (left) */}
          <div className="lg:col-span-7 flex flex-col items-start gap-gutter-md sm:gap-gutter-lg">
            {validRoles.length > 0 && (
              <div
                className="flex flex-wrap items-center justify-start gap-gutter-sm"
                role="list"
                aria-label="Roles"
                onMouseEnter={() => setRolesPaused(true)}
                onMouseLeave={() => setRolesPaused(false)}
              >
                {validRoles.map((role, index) => (
                  <span
                    key={role}
                    role="listitem"
                    onMouseEnter={() => setActiveRole(index)}
                    className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border font-label transition-colors duration-500 ease-in-out motion-reduce:transition-none ${
                      index === activeRole
                        ? 'bg-primary-container text-on-primary-container border-transparent'
                        : 'bg-surface-container-lowest text-on-surface border-outline-variant'
                    }`}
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
              <p className="font-body text-body-md sm:text-body-lg text-on-surface-variant text-pretty max-w-prose">
                {profile.intro}
              </p>
            )}

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-gutter-sm sm:gap-gutter-md w-full sm:w-auto pt-1 sm:pt-2 sm:justify-start">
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

          {/* Right column (lg+): backdrop behind the mascot, which is drawn by HeroMascot */}
          <div
            aria-hidden="true"
            className="hidden lg:flex lg:col-span-5 items-center justify-center self-stretch"
          >
            <div className="w-[21rem] aspect-square rounded-full bg-primary-container opacity-70" />
          </div>
        </div>
      </div>

      <HeroMascot className="bottom-0 h-56 md:h-64 lg:bottom-14 lg:h-[30rem]" />
    </section>
  );
}