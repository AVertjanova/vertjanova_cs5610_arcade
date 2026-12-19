import { CLIENT_ID } from "$app/env/private"
import { redirect } from '@sveltejs/kit';

export async function GET({ cookies }){
    //console.log(Object.keys(env));
    let state = crypto.randomUUID();
    cookies.set("state", state, {
        path: "/",  httpOnly: true, secure: true, sameSite: "lax", maxAge: 600
    });

    const params = new URLSearchParams({client_id: CLIENT_ID, state: state, scope: "user:email"})
    const url = "https://github.com/login/oauth/authorize?" + params;

    redirect(302, url, { external: true });
}