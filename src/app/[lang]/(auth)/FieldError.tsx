export function FieldError({ msg, id }: { msg?: string; id: string }) {
  return msg ? (
    <span id={id} className="text-[13px] text-err">
      {msg}
    </span>
  ) : null;
}
