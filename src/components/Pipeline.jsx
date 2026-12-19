import { useMemo, useRef, useState } from 'react';
import { pipeline } from '../data/profile';
import { projects } from '../data/projects';
import { filterValidItems, isValidValue } from '../utils/sanitize';

const STAGE_ICONS = {
  Source: 'sensors',
  ETL: 'sync_alt',
  Warehouse: 'database',
  Model: 'neurology',
  App: 'smartphone',
};

function formatSentenceCase(text) {
  if (!isValidValue(text)) return '';
  const trimmed = text.trim();
  return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
}

export default function Pipeline() {
  const tabRefs = useRef([]);

  const stages = useMemo(() => {
    if (!pipeline || typeof pipeline !== 'object') return [];

    const projectById = new Map(projects.map((project) => [project.id, project]));

    return Object.entries(pipeline)
      .filter(([stageName]) => isValidValue(stageName))
      .map(([stageName, projectIds], index) => {
        const ids = Array.isArray(projectIds) ? projectIds : [];
        const stageProjects = ids
          .map((id) => projectById.get(id))
          .filter((project) => project && isValidValue(project.title));

        return {
          name: stageName,
          stepNumber: String(index + 1).padStart(2, '0'),
          icon: STAGE_ICONS[stageName] || 'hub',
          projects: stageProjects,
        };
      });
  }, []);

  const defaultStage = useMemo(() => {
    const hasEtl = stages.some((stage) => stage.name === 'ETL');
    if (hasEtl) return 'ETL';
    return stages[0]?.name || '';
  }, [stages]);

  const [selectedStage, setSelectedStage] = useState(defaultStage);

  if (stages.length === 0) return null;

  const activeIndex = Math.max(
    0,
    stages.findIndex((stage) => stage.name === selectedStage)
  );
  const activeStage = stages[activeIndex] || stages[0];

  function selectStageByIndex(index) {
    const target = stages[index];
    if (!target) return;
    setSelectedStage(target.name);
    tabRefs.current[index]?.focus();
  }

  function handleTabKeyDown(event, index) {
    const lastIndex = stages.length - 1;

    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      event.preventDefault();
      selectStageByIndex(index === lastIndex ? 0 : index + 1);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      event.preventDefault();
      selectStageByIndex(index === 0 ? lastIndex : index - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      selectStageByIndex(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      selectStageByIndex(lastIndex);
    }
  }

  return (
    <section
      id="pipeline"
      aria-labelledby="pipeline-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 md:px-page-margin pb-section md:pb-section-lg"
    >
      <div className="bg-surface-container-lowest border border-outline-variant rounded-xl p-4 sm:p-6 md:p-gutter-xl min-w-0">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-xs sm:gap-gutter-md mb-4 md:mb-6">
          <div className="flex items-center gap-gutter-sm">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-accent shrink-0" aria-hidden="true" />
            <h2 id="pipeline-heading" className="font-label text-label-lg text-on-surface">
              Interactive data pipeline
            </h2>
          </div>
          <p className="font-body text-body-sm text-on-surface-variant">
            <span className="md:hidden">Swipe &amp; tap a stage to inspect projects</span>
            <span className="hidden md:inline">Select a stage to inspect related projects</span>
          </p>
        </div>

        {/* Stages: horizontal swipeable pills on mobile, 5-column row on desktop */}
        <div
          role="tablist"
          aria-label="Data pipeline stages"
          className="flex md:grid md:grid-cols-5 gap-2 md:gap-gutter-md overflow-x-auto md:overflow-visible pb-1 md:pb-0 snap-x snap-mandatory no-scrollbar items-stretch"
        >
          {stages.map((stage, index) => {
            const isSelected = stage.name === activeStage.name;
            const isLast = index === stages.length - 1;

            return (
              <button
                key={stage.name}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                id={`pipeline-tab-${stage.name.toLowerCase()}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls={`pipeline-panel-${stage.name.toLowerCase()}`}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setSelectedStage(stage.name)}
                onKeyDown={(event) => handleTabKeyDown(event, index)}
                className={`group shrink-0 snap-start md:shrink flex items-center justify-start gap-2 md:gap-gutter-sm px-3.5 py-2.5 md:p-4 rounded-full md:rounded-lg border text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change ${
                  isSelected
                    ? 'border-primary bg-primary-container text-on-primary-container'
                    : 'border-outline-variant bg-surface text-on-surface hover:border-primary'
                }`}
              >
                <span
                  className={`w-7 h-7 md:w-9 md:h-9 rounded-full flex items-center justify-center shrink-0 transition-colors duration-state-change ease-state-change ${
                    isSelected
                      ? 'bg-primary text-on-primary'
                      : 'bg-surface-container-lowest border border-outline-variant text-on-surface-variant'
                  }`}
                >
                  <span className="material-symbols-outlined text-body-md md:text-body-lg" aria-hidden="true">
                    {stage.icon}
                  </span>
                </span>

                <div className="flex flex-row md:flex-col items-center md:items-start gap-1.5 md:gap-0 min-w-0">
                  <span
                    className={`font-label text-label-sm whitespace-nowrap ${
                      isSelected ? 'text-primary' : 'text-on-surface-variant'
                    }`}
                  >
                    <span className="md:hidden">{stage.stepNumber}</span>
                    <span className="hidden md:inline">
                      {isSelected ? `${stage.stepNumber} · Active` : stage.stepNumber}
                    </span>
                  </span>
                  <span className="font-title text-label-lg md:text-title-md whitespace-nowrap md:truncate">
                    {stage.name}
                  </span>
                </div>

                {!isLast && (
                  <span
                    className={`material-symbols-outlined text-body-md ml-auto hidden md:inline-block shrink-0 ${
                      isSelected ? 'text-primary' : 'text-on-surface-variant'
                    }`}
                    aria-hidden="true"
                  >
                    arrow_forward
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Related Projects Preview Below Pipeline */}
        <div
          id={`pipeline-panel-${activeStage.name.toLowerCase()}`}
          role="tabpanel"
          aria-labelledby={`pipeline-tab-${activeStage.name.toLowerCase()}`}
          tabIndex={0}
          className="mt-4 md:mt-6 bg-surface border border-outline-variant rounded-lg p-4 sm:p-6 flex flex-col gap-gutter-md md:gap-gutter-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary min-w-0"
        >
          <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-accent-container text-on-accent-container font-label">
                <span className="w-2 h-2 rounded-full bg-accent shrink-0" aria-hidden="true" />
                <span className="text-label-sm">{activeStage.name} stage</span>
              </span>
              <span className="font-label text-label-md text-on-surface-variant">
                {activeStage.projects.length}{' '}
                {activeStage.projects.length === 1 ? 'project' : 'projects'}
              </span>
            </div>

            <a
              href="#projects"
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-surface-container-lowest border border-outline-variant text-primary hover:border-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 transition-colors duration-state-change ease-state-change"
            >
              <span className="font-label text-label-md">Browse all</span>
              <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
                arrow_downward
              </span>
            </a>
          </div>

          {activeStage.projects.length > 0 ? (
            <div
              className={`grid grid-cols-1 ${
                activeStage.projects.length > 1 ? 'md:grid-cols-2' : ''
              } gap-gutter-sm md:gap-gutter-md items-stretch`}
            >
              {activeStage.projects.map((project) => {
                const validStack = filterValidItems(project.stack);
                const summary = isValidValue(project.solution)
                  ? project.solution
                  : isValidValue(project.problem)
                  ? project.problem
                  : '';
                const categoryLabel = formatSentenceCase(project.category);
                const hasUrl = isValidValue(project.githubUrl);
                const actionLabel = isValidValue(project.linkLabel)
                  ? project.linkLabel
                  : 'GitHub';
                const iconName = isValidValue(project.icon) ? project.icon : 'folder';

                return (
                  <article
                    key={project.id}
                    className="bg-surface-container-lowest border border-outline-variant rounded-lg p-4 sm:p-5 flex flex-col justify-between gap-gutter-md min-w-0"
                  >
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="flex items-center gap-gutter-sm">
                        <span className="w-8 h-8 rounded-full bg-primary-container text-primary flex items-center justify-center shrink-0">
                          <span
                            className="material-symbols-outlined text-body-md"
                            aria-hidden="true"
                          >
                            {iconName}
                          </span>
                        </span>
                        {categoryLabel && (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-primary-container text-on-primary-container font-label text-label-sm">
                            {categoryLabel}
                          </span>
                        )}
                      </div>

                      <h3 className="font-headline text-headline-sm text-on-surface">
                        {project.title}
                      </h3>

                      {summary && (
                        <p className="font-body text-body-sm text-on-surface-variant text-pretty">
                          {summary}
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col gap-gutter-md pt-2">
                      {validStack.length > 0 && (
                        <div className="flex flex-wrap gap-gutter-xs">
                          {validStack.map((tech) => (
                            <span
                              key={tech}
                              className="font-label text-label-sm bg-surface border border-outline-variant text-on-surface px-3 py-1 rounded-full"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                      {hasUrl && (
                        <div className="pt-2 border-t border-outline-variant flex items-center justify-between">
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-primary font-label hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-sm"
                          >
                            <span className="text-label-md">{actionLabel}</span>
                            <span
                              className="material-symbols-outlined text-body-sm"
                              aria-hidden="true"
                            >
                              arrow_outward
                            </span>
                          </a>
                        </div>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <p className="font-body text-body-sm text-on-surface-variant">
              No projects listed for this stage.
            </p>
          )}
        </div>
      </div>
    </section>
  );
}