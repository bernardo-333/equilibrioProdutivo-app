import firebase from './firebase.js';
import { createDB } from './db-core.js';

export const DB = createDB(() => firebase.database());
