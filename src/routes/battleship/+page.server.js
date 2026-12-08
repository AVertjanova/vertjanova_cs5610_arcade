import { API_URL } from "#lib/server/api.js";

export async function load({params, fetch}) {
    const requestURL = API_URL + "/api/battleship";
    console.log(requestURL);
    const response = await fetch(requestURL);
    const jsonResponse = await response.json();
    
    //console.log(jsonResponse)

    return {
        games: jsonResponse
    }
}