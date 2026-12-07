const normalizedCategories = new Map([
  ['frontend', 'Frontend'],
  ['backend', 'Backend'],
  ['fullstack', 'Fullstack']
]);

export function normalizeProjectCategory(category) {
  if (typeof category !== 'string') return null;
  return normalizedCategories.get(category.trim().toLowerCase()) ?? null;
}

export function filterProjectsByCategory(projects, category) {
  if (!Array.isArray(projects)) return [];

  const categoryByFilter = {
    'FRONT-END': 'Frontend',
    'BACK-END': 'Backend',
    FULLSTACK: 'Fullstack'
  };
  const filtered = category === 'ALL'
    ? projects
    : projects.filter(
      project => normalizeProjectCategory(project?.category) === categoryByFilter[category]
    );

  return filtered
    .map((project, index) => ({ project, index }))
    .sort((left, right) => {
      const leftOrder = Number(left.project?.order ?? 0);
      const rightOrder = Number(right.project?.order ?? 0);
      const safeLeftOrder = Number.isFinite(leftOrder) ? leftOrder : 0;
      const safeRightOrder = Number.isFinite(rightOrder) ? rightOrder : 0;
      return safeLeftOrder - safeRightOrder || left.index - right.index;
    })
    .map(({ project }) => project);
}
