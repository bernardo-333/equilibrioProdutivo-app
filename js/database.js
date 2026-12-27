import { backend } from './firebase.js';
import { createDB } from './db-core.js';

export const DB = createDB(backend);
