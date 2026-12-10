"use client";

import { useEffect, useRef, useState } from "react";

interface CatalogImageProps {
  src?: string | null;
  alt: string;
  width: number | string;
  height: number | string;
  className?: string;
  loading?: "lazy" | "eager";
}

export default function CatalogImage({
  src,
  alt,
  width,
  height,
  className = "",
  loading = "lazy",
}: CatalogImageProps) {
  const imgRef = useRef<HTMLImageElement | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (img.complete) {
      if (img.naturalWidth > 0) {
        img.classList.add("is-loaded");
        img.parentElement?.classList.add("has-img");
      } else if (src) {
        setFailed(true);
        img.parentElement?.classList.remove("has-img");
      }
    }
  }, [src]);

  if (!src || failed) {
    return null;
  }

  return (
    <img
      ref={imgRef}
      src={src}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      data-ph=""
      className={className}
      onLoad={(e) => {
        const img = e.currentTarget;
        if (img.naturalWidth > 0) {
          img.classList.add("is-loaded");
          img.parentElement?.classList.add("has-img");
        }
      }}
      onError={(e) => {
        const img = e.currentTarget;
        img.classList.remove("is-loaded");
        img.parentElement?.classList.remove("has-img");
        setFailed(true);
      }}
    />
  );
}
