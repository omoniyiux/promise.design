import { Suspense } from "react";
import { Archivo } from "next/font/google";
import DashboardShell from "@/components/dashboard/DashboardShell";
import RequireAuth from "@/components/shared/RequireAuth";

const archivo = Archivo({ subsets: ["latin"] });

/**
 * Shell for the new dashboard design direction (Figma "Vendor Ui").
 * Uses Archivo (the design's typeface) for everything under /dashboard;
 * the responsive chrome (sidebar / drawer / transitions) lives in
 * DashboardShell, which needs to be a client component. Gated by
 * RequireAuth — only vendors with an account reach this shell.
 */
export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className={archivo.className}>
      <Suspense>
        <RequireAuth>
          <DashboardShell>{children}</DashboardShell>
        </RequireAuth>
      </Suspense>
    </div>
  );
}
