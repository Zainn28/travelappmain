// models/destinations.js
// The model handles all data access for destinations.
// All SQL is kept here - controllers never write SQL directly.
// This keeps a clean separation of concerns.

import { db } from '../tools/db.js';

// Get every destination from the database
export function getDestinations() {
    return db.prepare("SELECT * FROM destinations;").all();
}

// Get a single destination by its id
export function getDestinationById(id) {
    return db.prepare("SELECT * FROM destinations WHERE id = ?;").get(id);
}

// Insert a new destination into the database
export function createDestination({ name, country, photoUrl, description }) {
    return db.prepare(
        "INSERT INTO destinations (name, country, photo_url, description) VALUES (?, ?, ?, ?);"
    ).run(name, country, photoUrl, description);
}

// Delete a destination by its id
export function deleteDestination(id) {
    return db.prepare("DELETE FROM destinations WHERE id = ?;").run(id);
}
