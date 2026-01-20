import { UserButton } from "@clerk/nextjs";
import Link from "next/link";
import { LayoutDashboard, Menu, QrCode, Settings, Store } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col md:flex-row bg-slate-50 dark:bg-slate-900">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-col border-r bg-white dark:bg-slate-950 md:flex">
        <div className="flex h-16 items-center border-b px-6">
          <Link href="/dashboard" className="flex items-center gap-2 font-bold text-xl">
            <Store className="h-6 w-6 text-primary" />
            <span>QR Menu</span>
          </Link>
        </div>
        <nav className="flex-1 overflow-y-auto py-4">
          <ul className="grid gap-1 px-2">
            <li>
              <Button asChild variant="ghost" className="w-full justify-start gap-2">
                <Link href="/dashboard">
                  <LayoutDashboard className="h-4 w-4" />
                  overview
                </Link>
              </Button>
            </li>
            <li>
              <Button asChild variant="ghost" className="w-full justify-start gap-2">
                <Link href="/dashboard/menu">
                  <Menu className="h-4 w-4" />
                  Menu Management
                </Link>
              </Button>
            </li>
            <li>
              <Button asChild variant="ghost" className="w-full justify-start gap-2">
                <Link href="/dashboard/qr">
                  <QrCode className="h-4 w-4" />
                  QR Code
                </Link>
              </Button>
            </li>
            <li>
              <Button asChild variant="ghost" className="w-full justify-start gap-2">
                <Link href="/dashboard/settings">
                  <Settings className="h-4 w-4" />
                  Settings
                </Link>
              </Button>
            </li>
          </ul>
        </nav>
        <div className="border-t p-4">
           <div className="flex items-center gap-2">
             <UserButton />
             <span className="text-sm font-medium">Account</span>
           </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto">
        <header className="flex h-16 items-center justify-between border-b bg-white px-6 dark:bg-slate-950 md:hidden">
             <Link href="/dashboard" className="flex items-center gap-2 font-bold">
                <Store className="h-5 w-5" />
                <span>QR Menu</span>
             </Link>
             <UserButton />
        </header>
        <div className="p-6 md:p-8 max-w-6xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}
