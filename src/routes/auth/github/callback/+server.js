import { API_URL } from "#lib/server/api.js";
import {CLIENT_ID, CLIENT_SECRET} from "$app/env/private"
import { redirect } from "@sveltejs/kit";

export async function GET({ url, cookies, fetch}){
    const code = url.searchParams.get("code");
    const state = url.searchParams.get("state");

    const cookieState = cookies.get("state");

    if (cookieState !== state || !state){
        return new Response("Invalid state", { status: 400})
    }

    cookies.delete("state", { path: "/"})

    const res = await fetch("https://github.com/login/oauth/access_token", {
        method: "POST",
        headers: {"content-type": "application/json", "accept":"application/json"},
        body: JSON.stringify({client_id: CLIENT_ID, client_secret: CLIENT_SECRET, code: code})
});
    const data = await res.json();

    const apiRes = await fetch(API_URL + "/api/user/github-login", {
        method: "POST",
        headers: {"content-type": "application/json", "accept":"application/json"},
        body: JSON.stringify({accessToken: data.access_token})
    });

    if (!apiRes.ok){
        return new Response("Couldn't connect to API",{ status: 401 })
    }

    const apiData = await apiRes.json();

    const sessionId = apiData.sessionId;

    cookies.set("sessionId", sessionId, {
        path: "/",  httpOnly: true, secure: true, sameSite: "lax", maxAge: 604800
    });
    redirect(303, "/")

}