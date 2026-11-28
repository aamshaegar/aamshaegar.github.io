"use client";

import { useCallback, useState } from "react";
import ImageLightbox from "@/components/beautiful/image-lightbox";

// Profile photo with a soft glow; click to open it full screen
export default function Portrait({ src, alt, label = "Open photo" }) {
    const [open, setOpen] = useState(null);
    const close = useCallback(() => setOpen(null), []);
    return (
        <>
            <button type="button" onClick={() => setOpen(0)} aria-label={label}
                className="group relative mx-auto block w-56 shrink-0 cursor-zoom-in sm:w-64">
                <span aria-hidden className="absolute -inset-3 rounded-[2rem] bg-linear-to-br from-blue-500/40 to-cyan-400/40 opacity-70 blur-2xl transition-opacity group-hover:opacity-100" />
                <span className="relative block overflow-hidden rounded-[1.75rem] border-4 border-card shadow-2xl ring-1 ring-border">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={src} alt={alt} width={843} height={1098}
                        className="aspect-[4/5] w-full object-cover object-top transition duration-500 group-hover:scale-105" />
                </span>
            </button>
            <ImageLightbox images={[{ src, caption: alt }]} index={open} onClose={close} color="var(--color-primary)" />
        </>
    );
}
