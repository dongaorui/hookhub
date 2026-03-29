"use client";

import { useState, useMemo } from "react";
import { hooks } from "@/lib/data/hooks";
import { FilterBar } from "./FilterBar";
import { HookCard } from "./HookCard";

export function HookGrid() {
  const [selectedCategory, setSelectedCategory] = useState("全部");

  const filteredHooks = useMemo(() => {
    if (selectedCategory === "全部") {
      return hooks;
    }
    return hooks.filter((hook) => hook.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section className="w-full py-8">
      <FilterBar
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
      />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {filteredHooks.length === 0 ? (
          <div className="py-16 text-center text-zinc-500 dark:text-zinc-400">
            该分类下暂无 Hooks
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredHooks.map((hook) => (
              <HookCard key={hook.id} hook={hook} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
