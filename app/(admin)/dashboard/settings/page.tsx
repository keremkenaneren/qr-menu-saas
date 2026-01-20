import { getCafeForUser } from "@/lib/data";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

async function updateSettings(formData: FormData) {
    'use server';
    const user = await currentUser();
    if (!user) return;
    
    const cafe = await prisma.cafe.findFirst({ where: { userId: user.id } });
    if (!cafe) return;

    const name = formData.get("name") as string;
    // const slug = formData.get("slug") as string; // Changing slug breaks QR codes, maybe warn?

    // Theme
    const primaryColor = formData.get("primaryColor") as string;
    
    await prisma.cafe.update({
        where: { id: cafe.id },
        data: {
            name,
            themeConfig: {
                primaryColor, // Simple JSON
            }
        }
    });
    
    revalidatePath("/dashboard/settings");
    revalidatePath(`/menu/${cafe.slug}`);
}

export default async function SettingsPage() {
  const user = await currentUser();
  if (!user) redirect("/");
  
  const cafe = await getCafeForUser(user.id);
  if (!cafe) redirect("/onboarding");
  
  const theme = cafe.themeConfig as any || {};

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Cafe Settings</h1>
      
      <Card>
          <CardHeader>
              <CardTitle>General Information</CardTitle>
          </CardHeader>
          <CardContent>
              <form action={updateSettings} className="space-y-4">
                  <div className="space-y-2">
                      <Label>Cafe Name</Label>
                      <Input name="name" defaultValue={cafe.name} />
                  </div>
                   <div className="space-y-2">
                      <Label>Primary Color (Hex)</Label>
                      <div className="flex gap-2">
                        <Input type="color" name="primaryColor" defaultValue={theme.primaryColor || "#000000"} className="w-12 h-10 p-1" />
                        <Input name="primaryColorText" defaultValue={theme.primaryColor || "#000000"} placeholder="#000000" readOnly className="flex-1" />
                      </div>
                  </div>
                  <Button type="submit">Save Changes</Button>
              </form>
          </CardContent>
      </Card>
    </div>
  );
}
