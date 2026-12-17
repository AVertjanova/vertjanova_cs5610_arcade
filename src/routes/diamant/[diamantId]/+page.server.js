import { API_URL, PUBLIC_SOCKET_URL } from "#lib/server/api.js"

//import { PUBLIC_SOCKET_URL } from "#lib/server/api.js"

export async function load() {
    return {
        socketUrl: PUBLIC_SOCKET_URL
    };
}

// export async function load({params, fetch}){
//     const requestURL = API_URL + "/api/battleship/" + params.diamantId; 
//     const response = await fetch(requestURL);

//     return {
//         game: await response.json(),
//         socketUrl: PUBLIC_SOCKET_URL
//     };
// }