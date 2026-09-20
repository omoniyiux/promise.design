"use client";

import { useEffect, useRef, useState } from "react";
import PhoneMockup from "./PhoneMockup";

/**
 * Interactive process walkthrough: each step has its own app recording.
 * Drop the videos into /public/videos/ with the filenames below — the
 * placeholders disappear automatically once a file loads.
 * Clicking a step switches the video; when a video ends, the next step
 * activates on its own.
 */
const STEPS = [
  {
    step: "01",
    title: "Post your request",
    body: "Tell us what you need — pick a category, describe the job, set your location. It takes less than two minutes and it's free.",
    video: "/videos/post-request.mp4",
  },
  {
    step: "02",
    title: "Receive competing quotes",
    body: "Verified vendors near you respond with their best offers, usually within 1–2 hours during business hours.",
    video: "/videos/receive-quotes.mp4",
  },
  {
    step: "03",
    title: "Compare and chat",
    body: "Review quotes side by side, check ratings from real customers, and chat with vendors before you decide.",
    video: "/videos/compare-chat.mp4",
  },
  {
    step: "04",
    title: "Hire with confidence",
    body: "Pick the vendor that fits your budget and timeline. No surprise charges, no chasing people on WhatsApp.",
    video: "/videos/hire.mp4",
  },
];

/** Seconds a step stays active when its video is missing. */
const FALLBACK_SECONDS = 7;

export default function CustomerShowcase() {
  const [active, setActive] = useState(0);
  const [failed, setFailed] = useState<boolean[]>(() => STEPS.map(() => false));
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const goTo = (index: number) => setActive(index % STEPS.length);

  // Play the active step's video from the start; pause the rest.
  useEffect(() => {
    videoRefs.current.forEach((video, i) => {
      if (!video) return;
      if (i === active) {
        video.currentTime = 0;
        video.play().catch(() => {});
      } else {
        video.pause();
      }
    });
  }, [active]);

  // Auto-advance on a timer while the active step has no playable video.
  useEffect(() => {
    if (!failed[active]) return;
    const timer = setTimeout(() => goTo(active + 1), FALLBACK_SECONDS * 1000);
    return () => clearTimeout(timer);
  }, [active, failed]);

  return (
    <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
      {/* Step list */}
      <div className="rounded-3xl bg-white p-7 shadow-[0_24px_60px_rgba(10,20,41,0.18)] sm:p-10">
        {STEPS.map((item, i) => {
          const isActive = i === active;
          return (
            <button
              key={item.step}
              type="button"
              onClick={() => goTo(i)}
              aria-current={isActive}
              className="group relative flex w-full gap-5 pb-8 text-left last:pb-0"
            >
              {i < STEPS.length - 1 && (
                <span className="absolute left-5 top-11 h-[calc(100%-2.75rem)] w-px bg-brand-gray-100" />
              )}
              <span
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors duration-300 ${
                  isActive
                    ? "bg-brand-green-500 text-white"
                    : "bg-brand-green-50 text-brand-green-600 ring-1 ring-brand-green-500/20 group-hover:bg-brand-green-100"
                }`}
              >
                {item.step}
              </span>
              <div className="pt-1.5">
                <h3
                  className={`text-lg font-semibold transition-colors duration-300 ${
                    isActive ? "text-brand-dark-blue" : "text-brand-gray-400 group-hover:text-brand-gray-600"
                  }`}
                >
                  {item.title}
                </h3>
                {/* Body collapses when the step is inactive */}
                <div
                  className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                    isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <p className="max-w-md overflow-hidden leading-relaxed text-brand-gray-500">
                    <span className="block pt-1.5">{item.body}</span>
                  </p>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Phone — one video per step, crossfading */}
      <div className="flex justify-center lg:justify-end">
        <PhoneMockup>
          <div className="absolute inset-0">
            {STEPS.map((item, i) => (
              <div
                key={item.step}
                className={`absolute inset-0 transition-opacity duration-500 ${
                  i === active ? "opacity-100" : "pointer-events-none opacity-0"
                }`}
              >
                {failed[i] ? (
                  <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-[linear-gradient(180deg,#ffffff_0%,#f4fbe6_100%)] px-8 text-center">
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-green-500 text-sm font-bold text-white">
                      {item.step}
                    </span>
                    <p className="text-sm font-semibold text-brand-dark-blue">{item.title}</p>
                    <p className="text-xs text-brand-gray-400">Video coming soon</p>
                  </div>
                ) : (
                  <video
                    ref={(el) => {
                      videoRefs.current[i] = el;
                    }}
                    src={item.video}
                    muted
                    playsInline
                    preload="metadata"
                    onEnded={() => i === active && goTo(active + 1)}
                    onError={() =>
                      setFailed((prev) => prev.map((f, j) => (j === i ? true : f)))
                    }
                    className="h-full w-full object-cover"
                  />
                )}
              </div>
            ))}
          </div>
        </PhoneMockup>
      </div>
    </div>
  );
}
