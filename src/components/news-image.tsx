"use client";

import { useState } from "react";

type Props = {
  src: string;
  alt: string;
  className?: string;
  ratio?: string;
  priority?: boolean;
};

export default function NewsImage({ src, alt, className = "", ratio = "16/9", priority = false }: Props) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        aria-label={alt}
        role="img"
        style={{ aspectRatio: ratio }}
        className={`w-full bg-[#B80000] ${className}`}
      />
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      onError={() => setFailed(true)}
      style={{ aspectRatio: ratio }}
      className={`w-full object-cover bg-[#f2f2f2] ${className}`}
    />
  );
}
