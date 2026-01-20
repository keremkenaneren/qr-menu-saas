'use client';

import { createCafe } from "@/lib/actions/cafe-actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Label } from "@/components/ui/label";

export default function OnboardingPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-900 p-4">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Welcome to QR Menu SaaS</CardTitle>
          <CardDescription>Let's set up your cafe details to get started.</CardDescription>
        </CardHeader>
        <CardContent>
          <form action={createCafe} className="space-y-4">
             <div className="space-y-2">
                <Label htmlFor="name">Cafe Name</Label>
                <Input name="name" id="name" placeholder="My Awesome Cafe" required />
             </div>
             <div className="space-y-2">
                <Label htmlFor="slug">URL Slug used for QR Code</Label>
                <div className="flex items-center gap-2">
                    <span className="text-muted-foreground text-sm">/menu/</span>
                    <Input name="slug" id="slug" placeholder="my-awesome-cafe" required />
                </div>
             </div>
             <Button type="submit" className="w-full">Create Cafe & Dashboard</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
