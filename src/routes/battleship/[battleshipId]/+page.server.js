import {json} from "@sveltejs/kit"
import { API_URL } from "#lib/server/api.js"

export async function load({params, fetch}){
    const requestURL = API_URL + "/api/battleship/" + params.battleshipId; //is this called battleshipID? Where does this name come from?
    const response = await fetch(requestURL);
    const jsonResponse = await response.json();
    console.log(jsonResponse + requestURL)

    return {
        game: jsonResponse
    };
}