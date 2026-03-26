// main.js
// The entry point for the application.
// Deno.serve() starts the web server and calls our server function
// for every incoming request.

import { server } from './server.js';

console.log("Server running at http://localhost:8000");
Deno.serve(server);
