import { betterAuth } from "better-auth"
import { prismaAdapter } from "better-auth/adapters/prisma"
import { prisma } from "./prisma"

export const auth = betterAuth({
    database: prismaAdapter(prisma, { provider: "postgresql" }),
    socialProviders: {
        google: {
            clientId: process.env.GOOGLE_CLIENT_ID!,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET!,
        },
    },
    baseURL: process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000",
    session: {
        freshAge: 60 * 60 * 24 * 7, // 7 days
    },
    callbacks: {
        session: ({ session, user }: { session: any; user: any }) => {
            if (session.user) {
                session.user.id = user.id;
            }
            return session;
        },
    },
})

export const { handler } = auth
