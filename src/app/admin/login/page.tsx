import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { AdminLoginView } from "@/components/admin/AdminLoginView";
import { getCurrentAdminSession } from "@/lib/auth/session";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Administrator Sign In",
  robots: { index: false, follow: false },
};

export default async function AdminLoginPage() {
  const session = await getCurrentAdminSession();
  if (session) {
    redirect("/admin");
  }
  return <AdminLoginView />;
}
