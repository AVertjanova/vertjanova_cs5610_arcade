import { API_URL, PUBLIC_SOCKET_URL } from "#lib/server/api.js"

export async function load({params, fetch}){
    const requestURL = API_URL + "/api/battleship/" + params.diamantId; 
    const response = await fetch(requestURL);

    return {
        game: await response.json(),
        socketUrl: PUBLIC_SOCKET_URL
    };
}