import { json } from "@sveltejs/kit"
import { API_URL } from "#lib/server/api.js"

export async function GET({request, url, fetch, params}) {
    const requestURL = API_URL + "/api/battleship/" + params.battleshipId;
    const result = await fetch(requestURL, {
        method: "GET",
    });
    const boardJson = await result.json();
    return Response.json(boardJson)
}