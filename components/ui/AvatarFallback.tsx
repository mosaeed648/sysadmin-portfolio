"use client";

import { useState } from "react";
import Image from "next/image";

export function AvatarFallback() {
  const [errored, setErrored] = useState(false);

  return (
    <div className="relative h-44 w-44 rounded-full border-4 border-[var(--primary)]/80 p-1 shadow-[0_18px_40px_rgba(12,68,124,0.18)] md:h-52 md:w-52">
      <div className="relative h-full w-full overflow-hidden rounded-full bg-[var(--primary-dark)]">
        {!errored && (
          <Image
            src="/images/avatar.jpg"
            alt="Mohamed Saeed Ali"
            fill
            sizes="(max-width: 767px) 176px, 208px"
            className="object-cover"
            onError={() => setErrored(true)}
          />
        )}
        {errored && (
          <div className="absolute inset-0 flex items-center justify-center font-display text-5xl font-bold text-white md:text-6xl">
            MS
          </div>
        )}
      </div>
    </div>
  );
}
