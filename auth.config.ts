import type { NextAuthConfig } from 'next-auth';

export const authConfig = {
    pages: {
        signIn: '/login',
    },
    callbacks: {
        authorized({ auth, request: { nextUrl } }) {
            const isLoggedIn = !!auth?.user;
            const userRole = auth?.user?.role;

            // Check for admin routes
            const isOnAdmin =
                nextUrl.pathname.startsWith('/admin') ||
                /^\/[a-z]{2}\/admin/.test(nextUrl.pathname);

            // Check for user dashboard routes
            const isOnDashboard =
                nextUrl.pathname.startsWith('/dashboard') ||
                /^\/[a-z]{2}\/dashboard/.test(nextUrl.pathname);

            // Admin routes require ADMIN role
            if (isOnAdmin) {
                if (!isLoggedIn) return false;
                // @ts-ignore
                if (userRole !== 'ADMIN') {
                    return Response.redirect(new URL('/dashboard', nextUrl));
                }
                return true;
            }

            // User dashboard requires any authenticated user
            if (isOnDashboard) {
                if (isLoggedIn) return true;
                return false;
            }

            // Redirect authenticated users from login page
            if (isLoggedIn) {
                const isLoginPage = nextUrl.pathname === '/login' || /^\/[a-z]{2}\/login$/.test(nextUrl.pathname);
                if (isLoginPage) {
                    // @ts-ignore
                    const redirectUrl = userRole === 'ADMIN' ? '/admin/dashboard' : '/dashboard';
                    return Response.redirect(new URL(redirectUrl, nextUrl));
                }
                return true;
            }
            return true;
        },
    },
    providers: [], // Add providers with an empty array for now
} satisfies NextAuthConfig;
