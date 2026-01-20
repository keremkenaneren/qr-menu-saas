import { prisma } from "@/lib/prisma";
import { cache } from "react";

export const getCafeBySlug = cache(async (slug: string) => {
    return await prisma.cafe.findUnique({
        where: { slug },
        include: {
            categories: {
                where: { isActive: true },
                orderBy: { order: 'asc' },
                include: {
                    products: {
                        where: { isActive: true },
                        orderBy: { order: 'asc' },
                    },
                },
            },
        },
    });
});

export const getCafeForUser = async (userId: string) => {
    return await prisma.cafe.findFirst({
        where: { userId },
        include: {
            categories: {
                orderBy: { order: 'asc' },
                include: {
                    products: {
                        orderBy: { order: 'asc' },
                    }
                }
            }
        }
    });
};
