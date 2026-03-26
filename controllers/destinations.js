// controllers/destinations.js
// Controllers are request handlers with more structure.
// They make decisions: get data from models, pass it to views, return a response.
// No SQL and no raw HTML should appear here.

import { getDestinations, getDestinationById,
         createDestination, deleteDestination } from '../models/destinations.js';
import { destinationList, destinationDetail } from '../views/destinations.js';
import { render } from '../tools/render.js';
import { redirect } from '../tools/redirect.js';

// GET /destinations — show all destinations
export function destinationsController({ request }) {
    const destinations = getDestinations();
    return render(destinationList, { destinations });
}

// GET /destinations/:id — show one destination
export function destinationController({ request, id }) {
    const destination = getDestinationById(id);

    // If no destination was found, return a 404 response
    if (!destination) {
        const headers = new Headers({ 'content-type': 'text/html' });
        return new Response('<p>Destination not found.</p>', { headers, status: 404 });
    }

    return render(destinationDetail, { destination });
}

// POST /destinations — create a new destination from form data
export async function createDestinationController({ request }) {
    const formData = await request.formData();
    const name        = formData.get('name');
    const country     = formData.get('country');
    const photoUrl    = formData.get('photoUrl');
    const description = formData.get('description');

    // Basic validation: all fields must be filled in
    if (!name || !country || !photoUrl || !description) {
        const destinations = getDestinations();
        // Re-render the list page with an error message and a 400 Bad Request status
        return render(destinationList, {
            destinations,
            error: 'All fields are required. Please fill everything in.'
        }, 400);
    }

    // Save the new destination to the database
    createDestination({ name, country, photoUrl, description });

    // Redirect to the destinations list (Post/Redirect/Get pattern)
    return redirect('/destinations');
}

// POST /destinations/:id/delete — delete a destination
export function deleteDestinationController({ request, id }) {
    deleteDestination(id);
    return redirect('/destinations');
}
