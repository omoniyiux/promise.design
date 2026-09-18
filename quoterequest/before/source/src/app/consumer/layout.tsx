import type { Metadata } from "next";
import ConsumerShell from "@/components/consumer/ConsumerShell";
import RequireAuth from "@/components/shared/RequireAuth";

export const metadata: Metadata = {
  title: "Quote Request — Home",
};

export default function ConsumerLayout({ children }: { children: React.ReactNode }) {
  return (
    <RequireAuth>
      <ConsumerShell>{children}</ConsumerShell>
    </RequireAuth>
  );
}
