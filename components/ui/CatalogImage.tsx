"use client";

import { useEffect, useRef, useState } from "react";
import { assetUrl } from "@/lib/assets";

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

  const resolvedSrc = assetUrl(src);

  useEffect(() => {
    setFailed(false);
  }, [resolvedSrc]);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (img.complete) {
      if (img.naturalWidth > 0) {
        img.classList.add("is-loaded");
        img.parentElement?.classList.add("has-img");
      } else if (resolvedSrc) {
        setFailed(true);
        img.parentElement?.classList.remove("has-img");
      }
    }
  }, [resolvedSrc]);

  if (!resolvedSrc || failed) {
    return null;
  }

  return (
    <img
      ref={imgRef}
      src={resolvedSrc}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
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
