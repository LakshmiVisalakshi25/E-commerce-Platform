"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SearchBar() {
  const [query, setQuery] = useState("");

  const router = useRouter();

  const handleSearch = () => {
    if (!query.trim()) return;

    router.push(
      `/search?q=${encodeURIComponent(query)}`
    );
  };

  return (
    <div className="flex gap-2 mb-8">

      <input
        type="text"
        placeholder="Search products..."
        value={query}
        onChange={(e) =>
          setQuery(e.target.value)
        }
        className="
        border
        p-2
        rounded
        flex-1
        "
      />

      <button
        onClick={handleSearch}
        className="
        bg-black
        text-white
        px-4
        rounded
        "
      >
        Search
      </button>

    </div>
  );
}