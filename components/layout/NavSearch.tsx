"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useCatalog } from "@/components/providers/CatalogProvider";
import { scrollToTarget } from "@/lib/motion/smooth-scroll";

export default function NavSearch() {
  const catalog = useCatalog();
  const router = useRouter();
  const [localQuery, setLocalQuery] = useState("");

  useEffect(() => {
    if (catalog) {
      setLocalQuery(catalog.searchQuery);
    }
  }, [catalog?.searchQuery]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setLocalQuery(val);
    if (catalog) {
      catalog.setSearchQuery(val);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      const q = localQuery.trim();
      if (catalog) {
        catalog.setSearchQuery(q);
        if (document.querySelector("#arrivals")) {
          scrollToTarget("#arrivals");
        }
      } else {
        router.push(q ? `/?q=${encodeURIComponent(q)}#arrivals` : "/#arrivals");
      }
    } else if (e.key === "Escape" && catalog) {
      setLocalQuery("");
      catalog.setSearchQuery("");
    }
  };

  return (
    <input
      type="search"
      maxLength={100}
      value={localQuery}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      placeholder="Search TVs, ACs, appliances…"
      aria-label="Search products"
      className="[border:1px_solid_var(--c-line-2)] w-[clamp(150px,15vw,220px)] h-9 text-[length:var(--fs-xs)] [background:0_0] pt-0 pr-8.5 pb-0 pl-3 placeholder:text-[color:var(--c-muted)]"
    />
  );
}
