import BrandPanel from "./BrandPanel";
import WorkerPhotoStrip from "@/components/shared/WorkerPhotoStrip";

/**
 * Full-viewport auth layout with normal document flow: brand panel on the
 * left (lg+), vertically centered form column on the right. On mobile a
 * slim worker-photo band tops the screen in place of the brand panel.
 */
export default function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-white">
      <BrandPanel />
      <main className="flex min-h-screen min-w-0 flex-1 flex-col">
        <div
          className="relative h-[90px] shrink-0 overflow-hidden lg:hidden"
          style={{ background: "linear-gradient(to bottom, #ebffbd, #ffffff)" }}
        >
          <WorkerPhotoStrip />
        </div>
        <div className="mx-auto flex w-full max-w-lg flex-1 flex-col justify-center px-4 py-8 sm:px-8 lg:py-12">
          {children}
        </div>
      </main>
    </div>
  );
}
