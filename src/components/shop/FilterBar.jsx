"use client";

import React from "react";

const inputClass =
  "w-full rounded border border-black/15 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#DB4444]";

const FilterBar = ({ filters, onChange, onReset, resultCount }) => {
  const update = (key, value) => onChange({ ...filters, [key]: value });

  return (
    <div className="mb-6 min-w-0 rounded-lg border border-black/10 bg-white p-4 shadow-sm">
      <div className="mb-4 flex items-center justify-between gap-3">
        <p className="text-sm text-gray-600">
          Showing <span className="font-semibold text-black">{resultCount}</span> products
        </p>
        <button
          type="button"
          onClick={onReset}
          className="cursor-pointer text-xs font-medium text-[#DB4444] hover:underline"
        >
          Reset Filters
        </button>
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <input
          type="search"
          value={filters.search}
          onChange={(e) => update("search", e.target.value)}
          placeholder="Search products..."
          aria-label="Filter by keyword"
          className={inputClass}
        />
        <input
          type="number"
          min="0"
          value={filters.minPrice}
          onChange={(e) => update("minPrice", e.target.value)}
          placeholder="Min Price ($)"
          aria-label="Minimum price"
          className={inputClass}
        />
        <input
          type="number"
          min="0"
          value={filters.maxPrice}
          onChange={(e) => update("maxPrice", e.target.value)}
          placeholder="Max Price ($)"
          aria-label="Maximum price"
          className={inputClass}
        />
        <select
          value={filters.minRating}
          onChange={(e) => update("minRating", e.target.value)}
          aria-label="Minimum rating"
          className={inputClass}
        >
          <option value="">Any Rating</option>
          <option value="4.5">4.5★ & up</option>
          <option value="4">4★ & up</option>
          <option value="3">3★ & up</option>
        </select>
        <select
          value={filters.sortBy}
          onChange={(e) => update("sortBy", e.target.value)}
          aria-label="Sort products"
          className={inputClass}
        >
          <option value="">Sort: Featured</option>
          <option value="price:asc">Price: Low to High</option>
          <option value="price:desc">Price: High to Low</option>
          <option value="rating:desc">Top Rated</option>
          <option value="discount:desc">Biggest Discount</option>
          <option value="title:asc">Name: A–Z</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;
