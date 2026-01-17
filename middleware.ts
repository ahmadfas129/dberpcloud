import NextAuth from 'next-auth';
import { authConfig } from './auth.config';
import createMiddleware from 'next-intl/middleware';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);
const { auth } = NextAuth(authConfig);

export default auth((req) => {
    // 1. Run Auth check (provided by auth wrapper, which uses authorized callback)
    // If the user is not authorized, NextAuth will handle the redirect/error based on auth.config
    // If we get here, the user is authorized (or the route is public according to auth.config logic)

    // 2. Run i18n middleware for locale handling/redirection
    return intlMiddleware(req);
});

export const config = {
    // Matcher ignoring `/_next/`, `/api/`, .. etc.
    // We need to match /((?!api|_next/static|_next/image|favicon.ico).*)
    matcher: ['/((?!api|_next/static|_next/image|favicon.ico|.*\\.(?:png|jpg|jpeg|svg|gif|webp)$).*)'],
};
