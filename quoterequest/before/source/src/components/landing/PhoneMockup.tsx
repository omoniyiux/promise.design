import type { ReactNode } from "react";

/**
 * Empty device frame for the landing hero.
 * Drop a <video> (or any media) in as children later — it fills the screen.
 */
export default function PhoneMockup({ children }: { children?: ReactNode }) {
  return (
    <div className="relative mx-auto w-[240px] sm:w-[270px] lg:w-[290px]">
      {/* Soft glow behind the device */}
      <div className="absolute -inset-8 -z-10 rounded-full bg-white/35 blur-3xl" />

      {/* Device body */}
      <div className="rounded-[3rem] bg-brand-dark-blue p-2.5 shadow-[0_32px_80px_rgba(10,20,41,0.28)]">
        <div className="relative aspect-[9/19.5] w-full overflow-hidden rounded-[2.4rem] bg-brand-gray-50">
          {/* Notch */}
          <div className="absolute left-1/2 top-2.5 z-10 h-6 w-24 -translate-x-1/2 rounded-full bg-brand-dark-blue" />

          {children ?? (
            /* Placeholder screen — replaced by the app video */
            <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[linear-gradient(180deg,#ffffff_0%,#f4fbe6_100%)]">
              <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-green-500 text-xl font-bold text-white">
                Q
              </span>
              <p className="text-xs font-medium text-brand-gray-400">
                App preview coming soon
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Side buttons */}
      <div className="absolute -left-[3px] top-24 h-10 w-[3px] rounded-l bg-brand-dark-blue" />
      <div className="absolute -left-[3px] top-40 h-14 w-[3px] rounded-l bg-brand-dark-blue" />
      <div className="absolute -right-[3px] top-32 h-16 w-[3px] rounded-r bg-brand-dark-blue" />
    </div>
  );
}
