import { API_URL } from "#lib/server/api.js";
import { json } from "@sveltejs/kit";

//todo  - how do i get the person who is logged in here to send the username to the backend?

export async function POST({ request, url, fetch, params}) {
    const { row, col, battleshipId}  = await request.json();
    
    const result = await fetch(API_URL + '/api/battleship/' + battleshipId + '/shots', {
        method: 'POST', 
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({username: "Username1", row: Number(row), col: Number(col)})
    });

    console.log(result.status);
console.log(await result.text());
    //console.log(result.json());

    return Response.json({success: true})
}


