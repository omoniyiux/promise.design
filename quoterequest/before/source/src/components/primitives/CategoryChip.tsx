export default function CategoryChip({
  label,
  onPress,
}: {
  label: string;
  onPress?: () => void;
}) {
  return (
    <button
      onClick={onPress}
      className="flex items-center justify-center rounded-2xl border border-brand-gray-50 bg-brand-gray-50 p-2.5 text-sm leading-normal text-black"
    >
      {label}
    </button>
  );
}
