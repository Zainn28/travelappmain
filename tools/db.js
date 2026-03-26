// tools/db.js
// This file creates and exports our database connection.
// All models will import from here - only one connection is needed.

import { Database } from '@db/sqlite';

export const db = new Database("travel.db");
