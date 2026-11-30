"use client";

import { useState } from "react";
import { useLocale } from "@/components/LocaleProvider";

const T = {
  th: { hide: "ซ่อนรหัสผ่าน", show: "แสดงรหัสผ่าน" },
  en: { hide: "Hide password", show: "Show password" },
  zh: { hide: "隐藏密码", show: "显示密码" },
};

export function PasswordInput({ id, autoComplete, invalid }: { id: string; autoComplete: string; invalid?: boolean }) {
  const t = T[useLocale()];
  const [show, setShow] = useState(false);
  return (
    <div className="relative">
      <input
        id={id}
        name="password"
        type={show ? "text" : "password"}
        autoComplete={autoComplete}
        minLength={8}
        required
        className="input pr-12"
        aria-invalid={invalid}
        aria-describedby={`${id}-err`}
      />
      <button
        type="button"
        onClick={() => setShow((s) => !s)}
        aria-label={show ? t.hide : t.show}
        className="absolute top-1/2 right-1.5 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-lg text-soft hover:text-ink"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12Z" />
          <circle cx="12" cy="12" r="3" />
          {show && <path d="M3 3l18 18" />}
        </svg>
      </button>
    </div>
  );
}
