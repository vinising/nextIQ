import type { Metadata } from "next";
import { AdminLogin } from "@/components/admin/AdminLogin";
import { AdminShell } from "@/components/admin/AdminShell";
import { HomePageSections } from "@/components/HomePageSections";
import {
  getAdminSecret,
  isAdminAuthenticated,
  isAdminEnabled,
} from "@/lib/admin-auth";
import { readAllContent } from "@/lib/content-store";

export const metadata: Metadata = {
  title: "Edit Site | NextIQ Interiors",
  robots: { index: false, follow: false },
};

export default async function AdminPage() {
  if (!isAdminEnabled()) {
    return (
      <div className="flex min-h-[50vh] items-center justify-center px-6">
        <p className="text-sm text-grey">
          Admin is disabled. Set <code className="text-gold">ADMIN_SECRET</code> or run in development
          mode.
        </p>
      </div>
    );
  }

  const authenticated = await isAdminAuthenticated();
  const requiresPassword = Boolean(getAdminSecret()) || process.env.NODE_ENV !== "development";

  if (!authenticated && requiresPassword) {
    return <AdminLogin requiresPassword />;
  }

  return (
    <AdminShell initialContent={await readAllContent()}>
      <HomePageSections />
    </AdminShell>
  );
}
