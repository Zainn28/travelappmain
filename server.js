// server.js
// The router matches incoming requests to the correct controller.
// It uses the URLPattern API to handle dynamic URL segments like /destinations/:id
// The context object { request, id } is passed to controllers (as shown in lectures).

import { destinationsController, destinationController,
         createDestinationController, deleteDestinationController }
         from './controllers/destinations.js';
import { notFoundController } from './controllers/notFound.js';

// --- Define URL patterns ---
// These match the URL path to decide which controller to call.
const destinationsPattern = new URLPattern({ pathname: "/destinations" });
const destinationPattern  = new URLPattern({ pathname: "/destinations/:id" });
const deletePattern       = new URLPattern({ pathname: "/destinations/:id/delete" });

// --- The main server function ---
// This is called once for every incoming HTTP request.
export function server(request) {
    const { method, url } = request;

    // Redirect the root path to /destinations
    if (new URL(url).pathname === "/" && method === "GET") {
        const headers = new Headers({ location: "/destinations" });
        return new Response(null, { headers, status: 303 });
    }

    // GET /destinations — list all destinations
    if (destinationsPattern.test(url) && method === "GET") {
        return destinationsController({ request });
    }

    // POST /destinations — create a new destination
    if (destinationsPattern.test(url) && method === "POST") {
        return createDestinationController({ request });
    }

    // POST /destinations/:id/delete — must be checked BEFORE the detail route
    if (deletePattern.test(url) && method === "POST") {
        const { id } = deletePattern.exec(url).pathname.groups;
        return deleteDestinationController({ request, id });
    }

    // GET /destinations/:id — show one destination
    if (destinationPattern.test(url) && method === "GET") {
        const { id } = destinationPattern.exec(url).pathname.groups;
        return destinationController({ request, id });
    }

    // Nothing matched — return 404
    return notFoundController({ request });
}
