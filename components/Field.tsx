export function Field({
  name,
  label,
  type = "text",
  autoComplete,
  defaultValue,
  error,
  placeholder,
  minLength,
}: {
  name: string;
  label: string;
  type?: string;
  autoComplete: string;
  defaultValue?: string;
  error?: string;
  placeholder?: string;
  minLength?: number;
}) {
  const errorId = `${name}-error`;
  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-sm mb-1">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required
        minLength={minLength}
        autoComplete={autoComplete}
        defaultValue={defaultValue}
        placeholder={placeholder}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded-lg bg-bg border px-3 py-2 placeholder:text-muted ${error ? "border-error" : "border-border"}`}
      />
      {error && (
        <p id={errorId} className="text-error text-sm mt-1">
          {error}
        </p>
      )}
    </div>
  );
}
