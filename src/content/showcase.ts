import { approvedProjects, validateProjectSlugs, type ShowcaseProject } from './projects';

const preview = import.meta.env.PUBLIC_PORTFOLIO_PREVIEW === 'true';
const review = preview && import.meta.env.PUBLIC_PORTFOLIO_WORK_REVIEW === 'true';

export const usesConceptProjects = preview && !review;
export const showcaseProjects: readonly ShowcaseProject[] = usesConceptProjects
  ? (await import('./demo-projects')).demoProjects
  : approvedProjects;

validateProjectSlugs(showcaseProjects);
