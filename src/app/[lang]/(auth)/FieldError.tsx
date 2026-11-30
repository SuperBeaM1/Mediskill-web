export function FieldError({ msg, id }: { msg?: string; id: string }) {
  return msg ? (
    <span id={id} className="text-[0.8125rem] text-err">
      {msg}
    </span>
  ) : null;
}
