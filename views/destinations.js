// views/destinations.js
// Views generate HTML strings. No SQL or business logic goes here.
// Each exported function takes data as an argument and returns HTML.
// The render tool in tools/render.js wraps this output in a full page.

// Helper: turns one destination into a card (used inside destinationList)
const destinationCard = (destination) => `
    <article class="card">
        <img src="${destination.photo_url}" alt="Photo of ${destination.name}">
        <div class="card-body">
            <h2>${destination.name}</h2>
            <p>${destination.country}</p>
            <a href="/destinations/${destination.id}">View details →</a>
        </div>
    </article>
`;

// View: show all destinations as a grid of cards
// Also shows an error message if one is passed in (e.g. from failed form validation)
export function destinationList({ destinations, error }) {
    const cards = destinations.map(destinationCard).join("");

    const errorHTML = error
        ? `<p class="error">${error}</p>`
        : "";

    const emptyMessage = destinations.length === 0
        ? `<p>No destinations yet. <a href="/destinations/new">Add one!</a></p>`
        : "";

    return `
        <section aria-labelledby="destinations-heading">
            <h2 id="destinations-heading" class="page-heading">All Destinations</h2>
            <p class="page-subheading">Browse our collection of travel destinations.</p>

            <article class="form-section">
                <h2>Add a New Destination</h2>
                ${errorHTML}
                <form action="/destinations" method="POST">
                    <label for="name">Destination Name</label>
                    <input type="text" id="name" name="name" placeholder="e.g. Paris" required>

                    <label for="country">Country</label>
                    <input type="text" id="country" name="country" placeholder="e.g. France" required>

                    <label for="photoUrl">Photo URL</label>
                    <input type="url" id="photoUrl" name="photoUrl" placeholder="https://example.com/photo.jpg" required>

                    <label for="description">Description</label>
                    <textarea id="description" name="description" placeholder="Describe this destination..." required></textarea>

                    <button type="submit">Add Destination</button>
                </form>
            </article>

            ${emptyMessage}
            <div class="card-grid">
                ${cards}
            </div>
        </section>
    `;
}

// View: show a single destination in detail
export function destinationDetail({ destination }) {
    return `
        <a href="/destinations" class="back-link">← Back to all destinations</a>

        <article class="destination-detail" aria-labelledby="dest-heading">
            <img src="${destination.photo_url}" alt="Photo of ${destination.name}">
            <h2 id="dest-heading">${destination.name}</h2>
            <p class="country">📍 ${destination.country}</p>
            <p>${destination.description}</p>

            <form action="/destinations/${destination.id}/delete" method="POST" class="delete-form">
                <button type="submit" class="btn-danger"
                    onclick="return confirm('Delete this destination?')">
                    Delete this destination
                </button>
            </form>
        </article>
    `;
}
