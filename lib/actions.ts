'use server';

import { signIn } from '@/auth';
import { AuthError } from 'next-auth';
import { prisma } from './db';
import bcrypt from 'bcryptjs';
import { redirect } from '@/i18n/routing';

export async function authenticate(
    prevState: string | undefined,
    formData: FormData,
) {
    try {
        await signIn('credentials', formData);
    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case 'CredentialsSignin':
                    return 'Invalid credentials.';
                default:
                    return 'Something went wrong.';
            }
        }
        throw error;
    }
}

export async function register(
    prevState: string | undefined,
    formData: FormData,
) {
    try {
        const name = formData.get('name') as string;
        const email = formData.get('email') as string;
        const password = formData.get('password') as string;

        if (!name || !email || !password) {
            return 'Please fill in all fields.';
        }

        const existingUser = await prisma.user.findUnique({
            where: { email },
        });

        if (existingUser) {
            return 'Email already in use.';
        }

        const passwordHash = await bcrypt.hash(password, 10);

        await prisma.user.create({
            data: {
                name,
                email,
                passwordHash,
                role: 'USER',
            },
        });

        redirect({ href: '/login?registered=true', locale: 'en' });
    } catch (error) {
        if (error instanceof AuthError) {
            return 'Registration failed.';
        }
        // Redirect throws an error that should be rethrown
        if (error && typeof error === 'object' && 'digest' in error && (error as any).digest?.startsWith('NEXT_REDIRECT')) {
            throw error;
        }
        console.error('Registration error:', error);
        return 'An unexpected error occurred.';
    }
}
