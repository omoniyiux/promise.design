"use client";

import { useState } from "react";
import { Play } from "lucide-react";

type Tutorial = {
  role: string;
  title: string;
  youtubeId: string | null;
};

const TUTORIALS: Tutorial[] = [
  {
    role: "For vendors",
    title: "How to use Quote Request as a vendor",
    youtubeId: "rLrYXTTVN_o",
  },
  {
    role: "For customers",
    title: "How to use Quote Request as a customer",
    youtubeId: "7CKo-3oVq_g",
  },
];

function TutorialCard({ tutorial }: { tutorial: Tutorial }) {
  const [playing, setPlaying] = useState(false);
  const { role, title, youtubeId } = tutorial;

  if (!youtubeId) {
    return (
      <div className="flex aspect-video flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-brand-gray-100 bg-brand-gray-50 px-6 text-center">
        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-gray-500 shadow-sm">
          {role}
        </span>
        <p className="max-w-xs text-sm font-medium text-brand-gray-400">
          {title} — coming soon
        </p>
      </div>
    );
  }

  return (
    <div className="group relative aspect-video overflow-hidden rounded-3xl bg-brand-dark-blue shadow-[0_24px_60px_rgba(10,20,41,0.18)]">
      {playing ? (
        <iframe
          src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="h-full w-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="absolute inset-0 h-full w-full"
          aria-label={`Play video: ${title}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- external YouTube thumbnail */}
          <img
            src={`https://img.youtube.com/vi/${youtubeId}/maxresdefault.jpg`}
            alt={title}
            onError={(e) => {
              e.currentTarget.src = `https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`;
            }}
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-brand-dark-blue">
            {role}
          </span>

          <span className="absolute inset-0 flex items-center justify-center">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/95 shadow-lg transition-transform duration-300 group-hover:scale-110">
              <Play className="ml-1 h-6 w-6 fill-brand-dark-blue text-brand-dark-blue" />
            </span>
          </span>

          <span className="absolute inset-x-5 bottom-5 text-left text-base font-semibold text-white sm:text-lg">
            {title}
          </span>
        </button>
      )}
    </div>
  );
}

export default function TutorialVideos() {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
      {TUTORIALS.map((tutorial) => (
        <TutorialCard key={tutorial.title} tutorial={tutorial} />
      ))}
    </div>
  );
}
