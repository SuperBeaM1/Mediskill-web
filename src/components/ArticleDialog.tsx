"use client";

import { useRef } from "react";

/** A card that opens its article in a modal <dialog> (Esc, focus and the backdrop come from the browser). */
export function ArticleDialog({ card, label, close, className = "", children }: { card: React.ReactNode; label: string; close: string; className?: string; children: React.ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  return (
    <div className={`relative ${className}`}>
      {card}
      {/* Stretched over the card so the whole card is one button, without putting headings inside a <button> */}
      <button type="button" aria-label={label} onClick={() => dialog.current!.showModal()} className="absolute inset-0 cursor-pointer rounded-[inherit]" />
      <dialog
        ref={dialog}
        // A click on the dialog element itself (not its content) is a click on the backdrop
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        className="m-auto max-h-[90svh] w-[min(760px,calc(100%-32px))] overflow-y-auto rounded-3xl border border-line bg-[#0b1036] p-0 text-ink shadow-[0_40px_120px_-30px_rgba(242,122,18,.5)] backdrop:bg-[#070b24]/80 backdrop:backdrop-blur-sm open:animate-[dialog-in_0.35s_cubic-bezier(0.2,0.7,0.2,1)]"
      >
        <button type="button" aria-label={close} onClick={() => dialog.current!.close()} className="sticky top-3 z-10 float-right mr-3 grid size-10 cursor-pointer place-items-center rounded-full bg-black/40 text-white backdrop-blur hover:bg-[#FDA85A] hover:text-[#2a1600]">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18" /></svg>
        </button>
        {children}
      </dialog>
    </div>
  );
}
