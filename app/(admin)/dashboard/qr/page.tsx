import { getCafeForUser } from "@/lib/data";
import { currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, ExternalLink } from "lucide-react";
import Link from "next/link";

export default async function QRPage() {
  const user = await currentUser();
  if (!user) redirect("/");
  
  const cafe = await getCafeForUser(user.id);
  if (!cafe) redirect("/onboarding");

  // In production, use real domain. Localhost for dev.
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const menuUrl = `${baseUrl}/menu/${cafe.slug}`;
  const qrApiUrl = `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(menuUrl)}`;

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">QR Code Management</h1>
      
      <div className="grid md:grid-cols-2 gap-8">
          <Card>
              <CardHeader>
                  <CardTitle>Your Live QR Code</CardTitle>
                  <CardDescription>Scan this code to view your digital menu.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col items-center space-y-4">
                  <div className="border p-4 bg-white rounded-lg shadow-sm">
                      {/* Using simple img tag for external QR API */}
                      <img src={qrApiUrl} alt="Cafe QR Code" width={250} height={250} />
                  </div>
                  <div className="flex gap-2">
                      <Button variant="outline" asChild>
                          <a href={qrApiUrl} download="menu-qr.png" target="_blank">
                              <Download className="mr-2 h-4 w-4" /> Download PNG
                          </a>
                      </Button>
                      <Button asChild>
                          <Link href={`/menu/${cafe.slug}`} target="_blank">
                              <ExternalLink className="mr-2 h-4 w-4" /> Open Menu Link
                          </Link>
                      </Button>
                  </div>
              </CardContent>
          </Card>
          
          <Card>
              <CardHeader>
                  <CardTitle>Usage Tips</CardTitle>
              </CardHeader>
              <CardContent className="prose text-sm text-muted-foreground">
                  <ul>
                      <li>Print this QR code and place it on your tables.</li>
                      <li>You can download the high-resolution version.</li>
                      <li>If you change your Cafe Slug in settings (not yet implemented safely), this QR code will stop working.</li>
                  </ul>
              </CardContent>
          </Card>
      </div>
    </div>
  );
}
