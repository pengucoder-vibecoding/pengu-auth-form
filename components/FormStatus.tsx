// One polite live region per form: screen readers announce the result of each submit.
export function FormStatus({ ok, message }: { ok: boolean; message: string }) {
  return (
    <p role="status" aria-live="polite" className={`text-sm mb-4 ${ok ? "text-success" : "text-error"}`}>
      {message}
    </p>
  );
}
