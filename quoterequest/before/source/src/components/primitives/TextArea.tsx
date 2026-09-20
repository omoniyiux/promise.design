export default function TextArea({
  placeholder,
  value,
  onChangeText,
}: {
  placeholder?: string;
  value?: string;
  onChangeText?: (text: string) => void;
}) {
  return (
    <textarea
      placeholder={placeholder}
      value={value}
      onChange={(e) => onChangeText?.(e.target.value)}
      className="h-30 w-full resize-none rounded-3xl border border-brand-gray-100 bg-white px-3.5 pt-3.5 text-sm leading-tight text-black outline-none placeholder:text-brand-gray-400"
    />
  );
}
