import { writeFileSync } from 'node:fs';
import { PROJECTS, USERS } from '../src/features/projects/data/data/projects.data';

writeFileSync('db.json', JSON.stringify({ projects: PROJECTS, users: USERS }, null, 2));
