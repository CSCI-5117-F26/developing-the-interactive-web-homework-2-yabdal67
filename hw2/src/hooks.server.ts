/* From Better Auth doc on hooking up Sveltekit */
import { auth } from "#lib/server/auth.ts";
import { svelteKitHandler } from "better-auth/svelte-kit";
import { building } from "$app/env";
import { redirect } from "@sveltejs/kit";

const PUBLIC_ROUTES = new Set(['/']);
const API_AUTH_ROUTE = '/api/auth/'
export async function handle({ event, resolve }) {
    // check session
    const session = await auth.api.getSession({ headers: event.request.headers });
    if (session) {
        event.locals.session = session.session;
        event.locals.user = session.user;
    }

    // logged in user flow 
    const currUrl = event.route.id;
    if (event.locals.user && currUrl === '/') {
        redirect(303, '/todos');
    }
    // not logged in
    const isAuth = event.url.pathname.startsWith(API_AUTH_ROUTE);
    if (!event.locals.user && currUrl !== null && !PUBLIC_ROUTES.has(currUrl) && !isAuth) {
        redirect(303, '/')
    }
    return svelteKitHandler({ event, resolve, auth, building });
}

