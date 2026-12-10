import { API_URL } from "#lib/server/api.js";

export async function handleFetch({event, request, fetch}) {
    const sessionId = event.cookies.get("sessionId");
    if (sessionId && request.url.startsWith(API_URL)){
        request.headers.set("cookie", `sessionId=${sessionId}`);
    }
    return fetch(request);
}

