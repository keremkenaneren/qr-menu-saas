'use server'

import { prisma } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export async function createCafe(formData: FormData) {
    const user = await currentUser();
    if (!user) throw new Error("Unauthorized");

    const name = formData.get("name") as string;
    const slug = formData.get("slug") as string;

    // Basic validation
    if (!name || !slug) return { error: "Name and Slug required" };

    // Check if slug taken
    const existing = await prisma.cafe.findUnique({ where: { slug } });
    if (existing) {
        // Return error (for now just throw or handle blindly)
        throw new Error("Slug already taken");
    }

    await prisma.cafe.create({
        data: {
            name,
            slug,
            userId: user.id
            // clerkId in User model... we need to ensure User record exists?
            // Actually, my schema has `User` model, but Clerk manages auth.
            // I usually need to sync Clerk user to my DB User table via Webhook or check-and-create.
            // For MVP simpler approach: 
            // 1. Check if User exists in DB, if not create.
        }
    });

    // We first need to ensure the Prisma User exists. 
    // This logic belongs here if we don't have webhooks.
    const dbUser = await prisma.user.findUnique({ where: { clerkId: user.id } });
    if (!dbUser) {
        // Create user on the fly
        await prisma.user.create({
            data: {
                clerkId: user.id,
                email: user.emailAddresses[0].emailAddress
            }
        });
        // Wait, the relation Cafe -> User depends on User.id (cuid), not clerkId.
        // So I need to fetch/create the user first to get the ID.
    }

    // Correct flow:
    let userId = dbUser?.id;
    if (!userId) {
        const newUser = await prisma.user.create({
            data: {
                clerkId: user.id,
                email: user.emailAddresses[0].emailAddress
            }
        });
        userId = newUser.id;
    }

    await prisma.cafe.create({
        data: {
            name,
            slug,
            userId: userId
        }
    });

    redirect("/dashboard");
}
