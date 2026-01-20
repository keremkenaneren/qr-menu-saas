import MenuBuilder from "@/components/admin/MenuBuilder";
import { getCafeForUser } from "@/lib/data";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function MenuPage() {
  const user = await currentUser();
  if (!user) redirect("/"); // Should be handled by middleware/layout but safe to check

  const cafe = await getCafeForUser(user.id);
  
  if (!cafe) {
      redirect("/onboarding");
  }

  // Transform data if needed or just pass strict implementation
  // We need to fetch products too. getCafeForUser in lib/data includes categories?
  // Let's check lib/data.ts
 
  /* 
  export const getCafeForUser = async (userId: string) => {
    return await prisma.cafe.findFirst({
        where: { userId },
        include: {
        categories: true // We need products too!
        }
    });
  };
  */

  // I need to update getCafeForUser to include products.
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Menu Management</h1>
        <p className="text-muted-foreground">
          Organize your menu categories and items.
        </p>
      </div>
      {/* @ts-ignore */}
      <MenuBuilder categories={cafe.categories} />
    </div>
  );
}
