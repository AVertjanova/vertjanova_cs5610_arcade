import { API_URL } from "#lib/server/api.js"

export async function POST({request, url, fetch, params}) {
    const requestURL = API_URL + "/api/user/ticket";
    const result = await fetch(requestURL, {
        method: "POST",
    });
    const ticketJSON = await result.json();
    return Response.json(ticketJSON, { status: result.status});
}