// tasks/db-init.js
// Run this once to set up the database:  deno task db:init
// It creates the destinations table and inserts some starter data.
// You can re-run it any time to reset the database to a clean state.

import { db } from '../tools/db.js';

// Drop the table if it already exists so we start fresh
db.exec(`DROP TABLE IF EXISTS destinations;`);

// Create the destinations table
db.exec(`
    CREATE TABLE destinations (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        name        TEXT NOT NULL,
        country     TEXT NOT NULL,
        photo_url   TEXT NOT NULL,
        description TEXT NOT NULL
    );
`);

// Insert some sample destinations so the app looks good straight away
const insert = db.prepare(
    "INSERT INTO destinations (name, country, photo_url, description) VALUES (?, ?, ?, ?);"
);

insert.run(
    "Paris",
    "France",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/4/47/New_eiffel_tower_from_trocadero.jpg/640px-New_eiffel_tower_from_trocadero.jpg",
    "Paris is the capital of France and home to the iconic Eiffel Tower. Famous for its art, cuisine and romantic atmosphere, it attracts millions of visitors each year."
);

insert.run(
    "Tokyo",
    "Japan",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Skyscrapers_of_Shinjuku_2009_January.jpg/640px-Skyscrapers_of_Shinjuku_2009_January.jpg",
    "Tokyo is Japan's busy capital and one of the world's most populated cities. It blends ultra-modern skyscrapers with traditional temples and amazing street food."
);

insert.run(
    "Cape Town",
    "South Africa",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/24701-nature-natural-beauty-of-cape-town.jpg/640px-24701-nature-natural-beauty-of-cape-town.jpg",
    "Cape Town sits at the foot of the dramatic Table Mountain. It offers stunning beaches, a vibrant food scene, and easy access to wildlife and wine regions."
);

insert.run(
    "New York City",
    "United States",
    "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Southwest_corner_of_Central_Park%2C_looking_east%2C_NYC.jpg/640px-Southwest_corner_of_Central_Park%2C_looking_east%2C_NYC.jpg",
    "New York City is one of the most famous cities in the world. Home to Central Park, the Statue of Liberty, Broadway shows and some of the best pizza you will ever eat."
);

console.log("Database initialised with 4 seed destinations.");
db.close();
