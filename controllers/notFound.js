// controllers/notFound.js
// A fallback controller for any request that doesn't match a known route.
// Always returns a 404 status code.

export function notFoundController({ request }) {
    const path = new URL(request.url).pathname;
    const headers = new Headers({ 'content-type': 'text/html' });
    return new Response(
        `<p>404 — Page not found: <code>${path}</code></p>`,
        { headers, status: 404 }
    );
}
