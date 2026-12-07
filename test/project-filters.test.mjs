import test from 'node:test';
import assert from 'node:assert/strict';
import { filterProjectsByCategory } from '../app/lib/project-filters.mjs';

const projects = [
  { _id: 'back-end-later', category: 'Backend', order: 4 },
  { _id: 'legacy', order: 0 },
  { _id: 'front-end', category: 'Frontend', order: 2 },
  { _id: 'fullstack', category: 'Fullstack', order: 1 },
  { _id: 'back-end-first', category: 'Backend', order: 1 },
  { _id: 'tie', category: 'Frontend', order: 2 }
];

test('ALL includes every project and returns configured order with stable ties', () => {
  assert.deepEqual(
    filterProjectsByCategory(projects, 'ALL').map(project => project._id),
    ['legacy', 'fullstack', 'back-end-first', 'front-end', 'tie', 'back-end-later']
  );
});

test('category filters return only their category in configured order', () => {
  assert.deepEqual(
    filterProjectsByCategory(projects, 'FRONT-END').map(project => project._id),
    ['front-end', 'tie']
  );
  assert.deepEqual(
    filterProjectsByCategory(projects, 'BACK-END').map(project => project._id),
    ['back-end-first', 'back-end-later']
  );
  assert.deepEqual(
    filterProjectsByCategory(projects, 'FULLSTACK').map(project => project._id),
    ['fullstack']
  );
});

test('legacy unclassified projects appear in ALL and are excluded from category filters', () => {
  assert.equal(filterProjectsByCategory(projects, 'ALL').includes(projects[1]), true);
  assert.equal(filterProjectsByCategory(projects, 'FRONT-END').includes(projects[1]), false);
});

test('non-array input returns an empty list', () => {
  assert.deepEqual(filterProjectsByCategory(null, 'ALL'), []);
});
