"use client";

import React from "react";
import { formatCategoryLabel, normalizeCategory } from "@/utils/format";

const toCategoryOption = (value) => {
  if (value == null) return null;
  if (typeof value === "object") {
    const raw = value.slug || value.name || value.category || value.value || "";
    const slug = normalizeCategory(raw);
    return slug ? { slug, label: formatCategoryLabel(raw) || slug.replace(/-/g, " ") } : null;
  }
  const slug = normalizeCategory(value);
  if (!slug) return null;
  return { slug, label: formatCategoryLabel(value) || slug.replace(/-/g, " ") };
};

const CategorySidebar = ({
  categoryData = [],
  isLoading = false,
  selectedCategory = "All",
  setSelectedCategory,
}) => {
  const options = [{ slug: "all", label: "All" }];
  const seen = new Set(["all"]);

  (Array.isArray(categoryData) ? categoryData : []).forEach((item) => {
    const option = toCategoryOption(item);
    if (!option || seen.has(option.slug)) return;
    seen.add(option.slug);
    options.push(option);
  });

  const selectedSlug = normalizeCategory(selectedCategory) || "all";

  return (
    <aside className="w-full shrink-0 min-w-0 lg:w-[20%]">
      <h2 className="text-lg md:text-xl font-bold font-poppins pt-2 lg:pt-6">
        Shop by Category
      </h2>

      {isLoading ? (
        <ul className="pt-6 space-y-3">
          {Array(8)
            .fill("")
            .map((_, index) => (
              <li key={index} className="animate-pulse bg-gray-200 h-6 rounded" />
            ))}
        </ul>
      ) : (
        <ul className="flex min-w-0 flex-row gap-1 overflow-x-auto pt-4 lg:flex-col lg:overflow-x-visible lg:pt-6 no-scrollbar">
          {options.map((category) => {
            const active = selectedSlug === category.slug;
            return (
              <li key={category.slug} className="shrink-0">
                <button
                  type="button"
                  onClick={() => setSelectedCategory(category.slug === "all" ? "All" : category.slug)}
                  className={`cursor-pointer py-2 md:py-3 px-3 rounded text-left font-poppins capitalize transition whitespace-nowrap w-full ${
                    active
                      ? "bg-[#DB4444] text-white font-medium"
                      : "hover:bg-gray-100 text-gray-800"
                  }`}
                >
                  {category.label}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </aside>
  );
};

export default CategorySidebar;
