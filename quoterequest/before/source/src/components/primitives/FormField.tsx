export default function FormField({
  label,
  required = false,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-medium leading-tight text-brand-label-green">
        {label}
        {required && <span className="text-brand-error"> *</span>}
      </label>
      {children}
    </div>
  );
}
