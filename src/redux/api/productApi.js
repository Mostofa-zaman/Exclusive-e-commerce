import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { mockCategories, mockProducts } from "@/data/mockProducts";
import { getDiscountedPrice, normalizeCategory, slugify } from "@/utils/format";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://dummyjson.com/";

const getCategorySlug = (value) => normalizeCategory(value);

const toCategorySlug = (value) => {
  const slug = getCategorySlug(value);
  return slug;
};

const toCategoryList = (payload) => {
  if (!Array.isArray(payload)) return [];
  return payload.map((item) => toCategorySlug(item)).filter(Boolean);
};

const buildProductsQuery = (params = {}) => {
  const search = new URLSearchParams();
  if (params.limit) search.set("limit", String(params.limit));
  if (params.skip) search.set("skip", String(params.skip));
  const category = getCategorySlug(params.category);
  if (params.search) search.set("q", String(params.search).trim());
  if (params.sortBy && ["rating", "title"].includes(params.sortBy)) {
    search.set("sortBy", params.sortBy);
    search.set("order", params.order || "asc");
  }
  const qs = search.toString();
  const path = category && category !== "all"
    ? `/products/category/${encodeURIComponent(category)}`
    : "/products";
  return `${path}${qs ? `?${qs}` : ""}`;
};

const applyLocalFilters = (products, params = {}) => {
  let list = [...products];
  const category = getCategorySlug(params.category);
  if (category && category !== "all") {
    list = list.filter((item) => getCategorySlug(item.category) === category);
  }
  if (params.search) {
    const q = String(params.search).trim().toLowerCase();
    list = list.filter(
      (item) =>
        String(item.title || "").toLowerCase().includes(q) ||
        String(item.brand || "").toLowerCase().includes(q) ||
        getCategorySlug(item.category).replace(/-/g, " ").includes(q)
    );
  }
  if (params.minPrice != null && params.minPrice !== "") {
    list = list.filter((item) => getDiscountedPrice(item) >= Number(params.minPrice));
  }
  if (params.maxPrice != null && params.maxPrice !== "") {
    list = list.filter((item) => getDiscountedPrice(item) <= Number(params.maxPrice));
  }
  if (params.minRating) {
    list = list.filter((item) => item.rating >= Number(params.minRating));
  }

  if (params.sortBy) {
    const dir = params.order === "desc" ? -1 : 1;
    const valueOf = (item) => {
      if (params.sortBy === "discount") return item.discountPercentage || 0;
      if (params.sortBy === "price") return getDiscountedPrice(item);
      return item[params.sortBy] ?? 0;
    };
    list.sort((a, b) => {
      const av = valueOf(a);
      const bv = valueOf(b);
      if (typeof av === "string" && typeof bv === "string") {
        return av.localeCompare(bv) * dir;
      }
      return (Number(av) - Number(bv)) * dir;
    });
  }
  return list;
};

const paginate = (list, limit = 12, skip = 0) => ({
  products: list.slice(skip, skip + limit),
  total: list.length,
  skip,
  limit,
});

export const ProductApi = createApi({
  reducerPath: "productApi",
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL, timeout: 10000 }),
  endpoints: (build) => ({
    getProducts: build.query({
      queryFn: async (params = {}, _api, _extra, baseQuery) => {
        const result = await baseQuery(buildProductsQuery(params));
        if (result.error) {
          return { data: paginate(applyLocalFilters(mockProducts, params), params.limit || 12, params.skip || 0) };
        }
        const products = applyLocalFilters(result.data?.products || [], params);
        return {
          data: {
            ...result.data,
            products,
            total: products.length,
          },
        };
      },
    }),
    getCategories: build.query({
      queryFn: async (_arg, _api, _extra, baseQuery) => {
        const result = await baseQuery("/products/category-list");
        if (result.error) {
          return { data: [...new Set(toCategoryList(mockCategories))].sort() };
        }
        const categories = toCategoryList(result.data);
        const merged = [...new Set([...categories, ...toCategoryList(mockCategories)])].sort();
        return { data: merged.length ? merged : [...new Set(toCategoryList(mockCategories))].sort() };
      },
    }),
    getProduct: build.query({
      queryFn: async (id, _api, _extra, baseQuery) => {
        const result = await baseQuery(`/products/${id}`);
        if (!result.error) return result;
        const local = mockProducts.find((p) => String(p.id) === String(id));
        return local
          ? { data: local }
          : { error: { status: 404, data: { message: "Product not found" } } };
      },
    }),
  }),
});

export const {
  useGetProductsQuery,
  useGetCategoriesQuery,
  useGetProductQuery,
  useGetCategoriesQuery: useGetAllProductCategoryListQuery,
  useGetProductsQuery: useGetAllProductQuery,
  useGetProductQuery: useGetSingleProductQuery,
} = ProductApi;

export default ProductApi;
