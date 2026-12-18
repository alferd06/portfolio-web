import { useEffect, useMemo, useRef, useState } from 'react';
import { projects } from '../data/projects';
import { filterValidItems, isValidValue } from '../utils/sanitize';

const FILTER_TABS = [
  { id: 'all', label: 'All' },
  { id: 'data', label: 'Data' },
  { id: 'fullstack', label: 'Fullstack' },
  { id: 'mobile', label: 'Mobile' },
];

function formatCategoryLabel(category) {
  if (!isValidValue(category)) return '';
  const trimmed = category.trim().toLowerCase();
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

function ProjectScreenshot({ id, title, icon, image, featured = false }) {
  const imageSrc = isValidValue(image) ? image.trim() : `/projects/${id}.png`;
  const [imgError, setImgError] = useState(false);
  const iconName = isValidValue(icon) ? icon : 'folder';

  useEffect(() => {
    setImgError(false);
  }, [imageSrc]);

  if (imgError) {
    return (
      <div
        className={`w-full ${
          featured ? 'h-52 sm:h-72' : 'h-44'
        } bg-surface-container-low flex flex-col items-center justify-center gap-gutter-sm p-6 text-center text-on-surface-variant`}
      >
        <span className="w-12 h-12 rounded-full bg-surface-container-lowest border border-outline-variant text-primary flex items-center justify-center">
          <span className="material-symbols-outlined text-headline-sm" aria-hidden="true">
            {iconName}
          </span>
        </span>
        <span className="font-label text-label-sm">No preview available</span>
      </div>
    );
  }

  return (
    <img
      src={imageSrc}
      alt={`${title} screenshot`}
      loading="lazy"
      onError={() => setImgError(true)}
      className={`w-full ${featured ? 'h-52 sm:h-72' : 'h-44'} object-cover`}
    />
  );
}

function ProjectHighlights({ problem, solution, impact, compact = false }) {
  const items = [
    { label: 'Problem', value: problem },
    { label: 'Solution', value: solution },
    { label: 'Impact', value: impact },
  ].filter((entry) => isValidValue(entry.value));

  if (items.length === 0) return null;

  return (
    <dl className="flex flex-col gap-gutter-sm">
      {items.map((item) => (
        <div key={item.label} className="flex flex-col gap-0.5">
          <dt className="font-label text-label-sm text-on-surface">{item.label}</dt>
          <dd
            className={`font-body ${
              compact ? 'text-body-sm' : 'text-body-sm sm:text-body-md'
            } text-on-surface-variant text-pretty`}
          >
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function FeaturedProjectCard({ project }) {
  const validStack = filterValidItems(project.stack);
  const categoryLabel = formatCategoryLabel(project.category);
  const hasUrl = isValidValue(project.githubUrl);
  const actionLabel = isValidValue(project.linkLabel) ? project.linkLabel : 'GitHub';

  return (
    <article className="mb-6 sm:mb-8 bg-surface-container-lowest border border-outline-variant rounded-lg md:rounded-xl p-5 sm:p-gutter-lg lg:p-gutter-xl grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg lg:gap-gutter-xl items-center hover:border-primary transition-colors duration-state-change ease-state-change">
      <div className="lg:col-span-7 rounded-md md:rounded-lg overflow-hidden bg-surface-container-low border border-outline-variant">
        <ProjectScreenshot
          id={project.id}
          title={project.title}
          icon={project.icon}
          image={project.image}
          featured
        />
      </div>

      <div className="lg:col-span-5 flex flex-col gap-gutter-md">
        <div className="flex flex-wrap items-center gap-gutter-sm">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-container text-on-accent-container font-label">
            <span className="w-2 h-2 rounded-full bg-accent shrink-0" aria-hidden="true" />
            <span className="text-label-sm">Featured</span>
          </span>

          {categoryLabel && (
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label">
              <span className="text-label-sm">{categoryLabel}</span>
            </span>
          )}
        </div>

        <h3 className="font-headline text-headline-sm sm:text-headline-md text-on-surface">
          {project.title}
        </h3>

        <ProjectHighlights
          problem={project.problem}
          solution={project.solution}
          impact={project.impact}
        />

        {validStack.length > 0 && (
          <div className="flex flex-wrap gap-gutter-xs pt-1">
            {validStack.map((tech) => (
              <span
                key={tech}
                className="font-label text-label-sm bg-surface-container-low text-on-surface px-3 py-1 rounded-full"
              >
                {tech}
              </span>
            ))}
          </div>
        )}

        {hasUrl && (
          <footer className="pt-3 border-t border-outline-variant flex items-center justify-between">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-primary font-label hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
            >
              <span className="text-label-lg">{actionLabel}</span>
              <span className="material-symbols-outlined text-body-md" aria-hidden="true">
                arrow_outward
              </span>
            </a>
          </footer>
        )}
      </div>
    </article>
  );
}

function ProjectGridCard({ project }) {
  const validStack = filterValidItems(project.stack);
  const categoryLabel = formatCategoryLabel(project.category);
  const hasUrl = isValidValue(project.githubUrl);
  const actionLabel = isValidValue(project.linkLabel) ? project.linkLabel : 'GitHub';
  const iconName = isValidValue(project.icon) ? project.icon : 'folder';

  return (
    <article className="h-full bg-surface-container-lowest border border-outline-variant rounded-lg p-5 sm:p-gutter-lg flex flex-col gap-gutter-md hover:border-primary transition-colors duration-state-change ease-state-change">
      <div className="w-full rounded-md overflow-hidden bg-surface-container-low border border-outline-variant">
        <ProjectScreenshot
          id={project.id}
          title={project.title}
          icon={project.icon}
          image={project.image}
        />
      </div>

      <div className="flex items-center justify-between gap-gutter-sm">
        {categoryLabel && (
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label">
            <span className="text-label-sm">{categoryLabel}</span>
          </span>
        )}

        <span
          className="w-8 h-8 rounded-full bg-surface-container-low text-on-surface-variant flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          <span className="material-symbols-outlined text-body-md">{iconName}</span>
        </span>
      </div>

      <header className="flex flex-col gap-gutter-sm flex-1">
        <h3 className="font-headline text-headline-sm text-on-surface">{project.title}</h3>
        <ProjectHighlights
          problem={project.problem}
          solution={project.solution}
          impact={project.impact}
          compact
        />
      </header>

      {validStack.length > 0 && (
        <div className="flex flex-wrap gap-gutter-xs">
          {validStack.map((tech) => (
            <span
              key={tech}
              className="font-label text-label-sm bg-surface-container-low text-on-surface px-2.5 py-1 rounded-full"
            >
              {tech}
            </span>
          ))}
        </div>
      )}

      {hasUrl && (
        <footer className="pt-3 border-t border-outline-variant flex items-center justify-between">
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-primary font-label hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
          >
            <span className="text-label-md">{actionLabel}</span>
            <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
              arrow_outward
            </span>
          </a>
        </footer>
      )}
    </article>
  );
}

export default function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');
  const tabRefs = useRef([]);

  const validProjects = useMemo(() => {
    if (!Array.isArray(projects)) return [];
    return projects.filter((project) => project && isValidValue(project.title));
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === 'all') return validProjects;
    return validProjects.filter(
      (project) =>
        isValidValue(project.category) &&
        project.category.trim().toLowerCase() === activeFilter
    );
  }, [activeFilter, validProjects]);

  const featuredProjects = useMemo(
    () => filteredProjects.filter((project) => project.featured === true),
    [filteredProjects]
  );

  const regularProjects = useMemo(
    () => filteredProjects.filter((project) => project.featured !== true),
    [filteredProjects]
  );

  if (validProjects.length === 0) return null;

  function selectTabByIndex(index) {
    const target = FILTER_TABS[index];
    if (!target) return;
    setActiveFilter(target.id);
    tabRefs.current[index]?.focus();
  }

  function handleTabKeyDown(event, index) {
    const lastIndex = FILTER_TABS.length - 1;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      selectTabByIndex(index === lastIndex ? 0 : index + 1);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      selectTabByIndex(index === 0 ? lastIndex : index - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      selectTabByIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      selectTabByIndex(lastIndex);
    }
  }

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 md:px-page-margin py-section md:py-section-lg border-t border-outline-variant"
    >
      {/* Header & Filter Tabs */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg mb-8 sm:mb-10">
        <div className="flex flex-col gap-gutter-sm">
          <h2
            id="projects-heading"
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface text-balance"
          >
            Recent projects
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Selected work across data pipelines, machine learning, web platforms, and mobile apps.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Project categories"
          className="grid grid-cols-4 sm:inline-flex items-center gap-gutter-xs p-1.5 bg-surface-container-lowest border border-outline-variant rounded-full w-full sm:w-auto"
        >
          {FILTER_TABS.map((tab, index) => {
            const isSelected = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`project-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="projects-tabpanel"
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setActiveFilter(tab.id)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`px-2 sm:px-5 py-2 rounded-full font-label text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change ${
                  isSelected
                    ? 'bg-primary text-on-primary'
                    : 'text-on-surface-variant hover:text-on-surface hover:bg-surface-container-low'
                }`}
              >
                <span className="text-label-md sm:text-label-lg">{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tabpanel */}
      <div
        id="projects-tabpanel"
        role="tabpanel"
        aria-labelledby={`project-tab-${activeFilter}`}
      >
        {filteredProjects.length === 0 ? (
          <div className="bg-surface-container-lowest border border-outline-variant rounded-lg p-8 text-center">
            <p className="font-body text-body-md text-on-surface-variant">
              No projects found in this category.
            </p>
          </div>
        ) : (
          <>
            {featuredProjects.map((project) => (
              <FeaturedProjectCard key={project.id} project={project} />
            ))}

            {regularProjects.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md sm:gap-gutter-lg items-stretch">
                {regularProjects.map((project) => (
                  <ProjectGridCard key={project.id} project={project} />
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}