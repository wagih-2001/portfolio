import assert from 'node:assert/strict';
import test from 'node:test';
import { filterSkillsByCategory, normalizeSkillCategory } from '../app/lib/skill-filters.mjs';

const skills = [
  { name: 'React', category: 'Frontend' },
  { name: 'Node.js', category: 'Backend' },
  { name: 'MongoDB', category: 'Database' },
  { name: 'Unknown', category: 'Misc' }
];

test('All preserves every skill, including unrecognized categories', () => {
  assert.deepEqual(filterSkillsByCategory(skills, 'All'), skills);
});

test('Frontend and Backend filters match normalized existing category values only', () => {
  assert.deepEqual(filterSkillsByCategory(skills, 'Frontend'), [skills[0]]);
  assert.deepEqual(filterSkillsByCategory(skills, 'Backend'), [skills[1]]);
  assert.equal(normalizeSkillCategory(' frontend '), 'Frontend');
  assert.equal(normalizeSkillCategory('Database'), null);
});

test('unknown filters and empty results stay empty without removing All data', () => {
  assert.deepEqual(filterSkillsByCategory(skills, 'Tools'), []);
  assert.deepEqual(filterSkillsByCategory([], 'Frontend'), []);
  assert.equal(filterSkillsByCategory(skills, 'All').length, 4);
});
