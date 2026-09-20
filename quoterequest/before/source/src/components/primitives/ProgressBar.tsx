export type SegmentState = "empty" | "half" | "full";

export default function ProgressBar({
  segments,
}: {
  segments: [SegmentState, SegmentState, SegmentState, SegmentState];
}) {
  return (
    <div className="flex w-full max-w-[343px] justify-between gap-1">
      {segments.map((state, i) => (
        <div key={i} className="h-2.5 flex-1 overflow-hidden rounded-2xl bg-brand-gray-50">
          {state !== "empty" && (
            <div
              className="h-full rounded-2xl bg-brand-green-500 transition-all"
              style={{ width: state === "full" ? "100%" : "50%" }}
            />
          )}
        </div>
      ))}
    </div>
  );
}
