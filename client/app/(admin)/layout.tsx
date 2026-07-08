import { AdminSidebar } from "@/components/layout/admin-sidebar";
import { Topbar } from "@/components/layout/topbar";
import { AdminRouteGuard } from "@/components/layout/admin-route-guard";

/**
 * Admin layout containing AdminSidebar and Topbar, protected by AdminRouteGuard.
 */
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AdminRouteGuard>
      <div className="flex min-h-screen bg-muted/20">
        <AdminSidebar />
        <div className="flex-1 flex flex-col lg:pl-64 transition-all">
          <Topbar />
          <main className="flex-1 p-6 lg:p-10">{children}</main>
        </div>
      </div>
    </AdminRouteGuard>
  );
}
