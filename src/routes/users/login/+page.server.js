import { API_URL } from "#lib/server/api.js";
import { redirect, fail } from '@sveltejs/kit';

async function defaultActionsFunction({
    fetch, request, cookies
}){
    const data = await request.formData();
    // body with username and password
    const loginUrl = API_URL + "/api/user/login"
    const loginResponse = await fetch(loginUrl, {
        method: "POST",
        headers: { "content-type": "application/json"},
        body: JSON.stringify({
            username: data.get("username"),
            password: data.get("password")
        })
    })

    if(!loginResponse.ok){
        return fail(401, {message: "invalid username or password"} )
    }

    const loginResponseJson = await loginResponse.json();
    const sessionId = loginResponseJson.sessionId;
    cookies.set("sessionId", sessionId, {
        path: "/",  httpOnly: true, secure: true, sameSite: "lax", maxAge: 604800
    });
    redirect(303, "/battleship")
}

export const actions = {
    default: defaultActionsFunction
}