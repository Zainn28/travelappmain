// tools/render.js
// The render function takes a view function and some data.
// It calls the view to get HTML content, then wraps it in a full page.
// This means every page has the same consistent layout automatically.

export function render(viewFn, data = {}, status = 200) {
    // Call the view function with the data to get the page content
    const content = viewFn(data);

    // Wrap the content in a full HTML document with a shared layout
    const html = `
<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Travel Destinations</title>
        <style>
            /* ---- Reset & base ---- */
            *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
            body {
                font-family: system-ui, sans-serif;
                background: #f5f5f0;
                color: #222;
                min-height: 100vh;
                display: flex;
                flex-direction: column;
            }

            /* ---- Header ---- */
            header {
                background: #1a3c5e;
                color: white;
                padding: 1rem 2rem;
                display: flex;
                justify-content: space-between;
                align-items: center;
            }
            header h1 { font-size: 1.4rem; }
            header nav { display: flex; gap: 1rem; }
            header nav a {
                color: #aed6f1;
                text-decoration: none;
                font-size: 0.95rem;
            }
            header nav a:hover { color: white; }

            /* ---- Main content ---- */
            main {
                flex: 1;
                padding: 2rem;
                max-width: 900px;
                margin: 0 auto;
                width: 100%;
            }

            /* ---- Footer ---- */
            footer {
                background: #1a3c5e;
                color: #aed6f1;
                text-align: center;
                padding: 1rem;
                font-size: 0.85rem;
            }

            /* ---- Cards ---- */
            .card-grid {
                display: grid;
                grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
                gap: 1.5rem;
                margin-top: 1.5rem;
            }
            .card {
                background: white;
                border-radius: 8px;
                overflow: hidden;
                box-shadow: 0 2px 6px rgba(0,0,0,0.1);
            }
            .card img {
                width: 100%;
                height: 160px;
                object-fit: cover;
            }
            .card-body { padding: 1rem; }
            .card-body h2 { font-size: 1.1rem; margin-bottom: 0.25rem; }
            .card-body p { font-size: 0.9rem; color: #555; margin-bottom: 0.75rem; }
            .card-body a {
                color: #1a3c5e;
                font-weight: bold;
                text-decoration: none;
                font-size: 0.9rem;
            }
            .card-body a:hover { text-decoration: underline; }

            /* ---- Detail page ---- */
            .destination-detail img {
                width: 100%;
                max-height: 320px;
                object-fit: cover;
                border-radius: 8px;
                margin-bottom: 1.5rem;
            }
            .destination-detail h2 {
                font-size: 1.8rem;
                margin-bottom: 0.25rem;
            }
            .destination-detail .country {
                color: #888;
                font-size: 1rem;
                margin-bottom: 1rem;
            }
            .destination-detail p {
                line-height: 1.7;
                margin-bottom: 1.5rem;
            }

            /* ---- Forms ---- */
            .form-section {
                background: white;
                padding: 2rem;
                border-radius: 8px;
                box-shadow: 0 2px 6px rgba(0,0,0,0.1);
                margin-top: 1.5rem;
                max-width: 600px;
            }
            .form-section h2 { margin-bottom: 1.5rem; }
            .form-section label {
                display: block;
                font-size: 0.9rem;
                font-weight: bold;
                margin-bottom: 0.3rem;
                margin-top: 1rem;
            }
            .form-section input,
            .form-section textarea {
                width: 100%;
                padding: 0.6rem 0.8rem;
                border: 1px solid #ccc;
                border-radius: 5px;
                font-size: 0.95rem;
                font-family: inherit;
            }
            .form-section textarea { height: 100px; resize: vertical; }
            .form-section button {
                margin-top: 1.5rem;
                background: #1a3c5e;
                color: white;
                border: none;
                padding: 0.7rem 1.5rem;
                border-radius: 5px;
                font-size: 1rem;
                cursor: pointer;
            }
            .form-section button:hover { background: #255075; }

            /* ---- Error message ---- */
            .error {
                background: #fde8e8;
                color: #a00;
                border: 1px solid #f5c6c6;
                padding: 0.75rem 1rem;
                border-radius: 5px;
                margin-bottom: 1rem;
            }

            /* ---- Utility ---- */
            .back-link { display: inline-block; margin-bottom: 1.5rem; color: #1a3c5e; text-decoration: none; }
            .back-link:hover { text-decoration: underline; }
            .delete-form { display: inline; }
            .btn-danger {
                background: #c0392b;
                color: white;
                border: none;
                padding: 0.5rem 1rem;
                border-radius: 5px;
                cursor: pointer;
                font-size: 0.9rem;
                margin-top: 0.5rem;
            }
            .btn-danger:hover { background: #a93226; }
            .page-heading { margin-bottom: 0.5rem; }
            .page-subheading { color: #666; margin-bottom: 1.5rem; font-size: 0.95rem; }
        </style>
    </head>
    <body>
        <header>
            <h1>✈ Travel Destinations</h1>
            <nav>
                <a href="/destinations">All Destinations</a>
                <a href="/destinations/new">Add New</a>
            </nav>
        </header>
        <main>
            ${content}
        </main>
        <footer>
            <p>&copy; Travel Destinations App — CTEC2712 Web Application Development</p>
        </footer>
    </body>
</html>`;

    const headers = new Headers();
    headers.set("content-type", "text/html");
    return new Response(html, { headers, status });
}
