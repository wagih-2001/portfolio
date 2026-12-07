const normalizedCategories = new Map([
  ['frontend', 'Frontend'],
  ['backend', 'Backend'],
  ['database', 'Database'],
  ['tools', 'Tools']
]);

export function normalizeSkillCategory(category) {
  if (typeof category !== 'string') return null;
  return normalizedCategories.get(category.trim().toLowerCase()) ?? null;
}

export function filterSkillsByCategory(skills, category) {
  if (!Array.isArray(skills)) return [];
  if (category === 'All') return skills;

  return skills.filter(
    skill => normalizeSkillCategory(skill?.category) === category
  );
}
