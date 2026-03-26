// tools/redirect.js
// A redirect sends the browser to a different URL.
// Status 303 "See Other" is the correct code after a POST request.
// This is part of the Post/Redirect/Get (PRG) pattern.

export function redirect(location) {
    const status = 303;
    const headers = new Headers();
    headers.set("location", location);
    return new Response(null, { headers, status });
}
