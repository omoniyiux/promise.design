/**
 * App Store / Google Play download badges.
 * Point the hrefs at the real store listings once the app is live.
 */
export default function StoreBadges() {
  return (
    <div className="flex flex-wrap gap-3">
      <a
        href="#"
        aria-label="Download on the App Store"
        className="flex items-center rounded-full bg-white py-3.5 pl-6 pr-5 shadow-sm transition-transform hover:scale-[1.02]"
      >
        <span className="text-base font-semibold text-brand-dark-blue">
          Download on the App Store
        </span>
        <span className="mx-4 h-6 w-px bg-brand-dark-blue/15" />
        <svg viewBox="0 0 24 24" className="h-6 w-6 fill-brand-dark-blue" aria-hidden="true">
          <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
        </svg>
      </a>

      <a
        href="#"
        aria-label="Get it on Google Play"
        className="flex items-center rounded-full bg-brand-green-500-alt py-3.5 pl-6 pr-5 shadow-sm transition-all hover:scale-[1.02] hover:bg-brand-green-600"
      >
        <span className="text-base font-semibold text-white">Get it on Google Play</span>
        <span className="mx-4 h-6 w-px bg-white/20" />
        <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true">
          <path fill="#00d95f" d="M3 20.5V3.5c0-.59.34-1.11.84-1.35L13.69 12l-9.85 9.85c-.5-.25-.84-.76-.84-1.35z" />
          <path fill="#ffcf00" d="M17.89 9.5 15.39 12l2.5 2.5 2.27-1.32c.35-.28.59-.68.59-1.18s-.25-.92-.59-1.19L17.89 9.5z" />
          <path fill="#f43249" d="M6.05 21.34 16.81 15.12 14.54 12.85 6.05 21.34z" />
          <path fill="#00e3ff" d="M6.05 2.66 14.54 11.15 16.81 8.88 6.05 2.66z" />
        </svg>
      </a>
    </div>
  );
}
