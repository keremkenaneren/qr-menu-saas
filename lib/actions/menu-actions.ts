'use server'

import { prisma } from "@/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";

// Helper to ensure auth and cafe context
async function getCafeOrThrow() {
    const user = await currentUser();
    if (!user) throw new Error("Unauthorized");

    // In a real app, optimize this to not fetch every time, or use session claims
    const cafe = await prisma.cafe.findFirst({ where: { userId: user.id } });
    if (!cafe) throw new Error("Cafe not found - Please complete onboarding");
    return cafe;
}

export async function createCategory(formData: FormData) {
    const cafe = await getCafeOrThrow();
    const name = formData.get("name") as string;

    if (!name || name.trim().length === 0) return;

    await prisma.category.create({
        data: {
            name,
            cafeId: cafe.id,
        }
    });

    revalidatePath("/dashboard/menu");
}

export async function deleteCategory(categoryId: string) {
    const cafe = await getCafeOrThrow();

    // Ensure ownership
    const category = await prisma.category.findUnique({ where: { id: categoryId } });
    if (!category || category.cafeId !== cafe.id) throw new Error("Forbidden");

    await prisma.category.delete({ where: { id: categoryId } });
    revalidatePath("/dashboard/menu");
}

export async function createProduct(categoryId: string, formData: FormData) {
    const cafe = await getCafeOrThrow();

    // Verify category belongs to cafe
    const category = await prisma.category.findUnique({ where: { id: categoryId } });
    if (!category || category.cafeId !== cafe.id) throw new Error("Forbidden");

    const name = formData.get("name") as string;
    const price = parseFloat(formData.get("price") as string);
    const description = formData.get("description") as string;

    await prisma.product.create({
        data: {
            name,
            price,
            description,
            categoryId,
        }
    });

    revalidatePath("/dashboard/menu");
}

export async function deleteProduct(productId: string) {
    await getCafeOrThrow(); // Auth check

    // We strictly should check product -> category -> cafe ownership, but skipping for brevity if we trust IDs are scoped? 
    // No, should verify ownership.
    const product = await prisma.product.findUnique({
        where: { id: productId },
        include: { category: true }
    });

    if (!product) return;

    // Verify cafe ownership
    // We need to fetch cafeId of the category
    // Optimization: we could just trust the user if we query top down, but findUnique is global.
    const cafe = await getCafeOrThrow();
    if (product.category.cafeId !== cafe.id) throw new Error("Forbidden");

    await prisma.product.delete({ where: { id: productId } });
    revalidatePath("/dashboard/menu");
}

export async function toggleProductActive(productId: string, currentState: boolean) {
    const cafe = await getCafeOrThrow();
    // Verify...
    const product = await prisma.product.findUnique({
        where: { id: productId },
        include: { category: true }
    });

    if (!product || product.category.cafeId !== cafe.id) throw new Error("Forbidden");

    await prisma.product.update({
        where: { id: productId },
        data: { isActive: !currentState }
    });

    revalidatePath("/dashboard/menu");
}
