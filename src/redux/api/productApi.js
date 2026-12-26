import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { mockCategories, mockProducts } from "@/data/mockProducts";
import { slugify } from "@/utils/format";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "https://dummyjson.com/";

const buildProductsQuery = (params = {}) => {
  const search = new URLSearchParams();
  if (params.limit) search.set("limit", String(params.limit));
  if (params.skip) search.set("skip", String(params.skip));
  if (params.category && params.category !== "All")
    search.set("category", slugify(params.category));
  if (params.search) search.set("q", String(params.search));
  if (params.sortBy && ["price", "rating", "title"].includes(params.sortBy)) {
    search.set("sortBy", params.sortBy);
    search.set("order", params.order || "asc");
  }
  const qs = search.toString();
  return `/products${qs ? `?${qs}` : ""}`;
};

const applyLocalFilters = (products, params = {}) => {
  let list = [...products];
  const category = params.category && slugify(params.category);
  if (category && category !== "all") {
    list = list.filter((item) => slugify(item.category) === category);
  }
  if (params.search) {
    const q = String(params.search).toLowerCase();
    list = list.filter(
      (item) =>
        item.title?.toLowerCase().includes(q) ||
        item.brand?.toLowerCase().includes(q) ||
        item.category?.toLowerCase().includes(q)
    );
  }
  if (params.minPrice != null && params.minPrice !== "") {
    list = list.filter((item) => item.price >= Number(params.minPrice));
  }
  if (params.maxPrice != null && params.maxPrice !== "") {
    list = list.filter((item) => item.price <= Number(params.maxPrice));
  }
  if (params.minRating) {
    list = list.filter((item) => item.rating >= Number(params.minRating));
  }

  if (params.sortBy) {
    const dir = params.order === "desc" ? -1 : 1;
    list.sort((a, b) => {
      const av = params.sortBy === "discount" ? a.discountPercentage || 0 : a[params.sortBy] ?? 0;
      const bv = params.sortBy === "discount" ? b.discountPercentage || 0 : b[params.sortBy] ?? 0;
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
  baseQuery: fetchBaseQuery({ baseUrl: API_BASE_URL }),
  endpoints: (build) => ({
    getProducts: build.query({
      queryFn: async (params = {}, _api, _extra, baseQuery) => {
        const result = await baseQuery(buildProductsQuery(params));
        if (result.error) {
          return { data: paginate(applyLocalFilters(mockProducts, params), params.limit || 12, params.skip || 0) };
        }
        let products = result.data?.products || [];
        if (params.minPrice != null && params.minPrice !== "") {
          products = products.filter((p) => p.price >= Number(params.minPrice));
        }
        if (params.maxPrice != null && params.maxPrice !== "") {
          products = products.filter((p) => p.price <= Number(params.maxPrice));
        }
        if (params.minRating) {
          products = products.filter((p) => p.rating >= Number(params.minRating));
        }
        if (params.sortBy === "discount") {
          products.sort((a, b) =>
            ((a.discountPercentage || 0) - (b.discountPercentage || 0)) *
            (params.order === "desc" ? -1 : 1)
          );
        }
        const hasLocalFilter =
          params.minPrice != null ||
          params.maxPrice != null ||
          params.minRating ||
          params.sortBy === "discount";
        return {
          data: {
            ...result.data,
            products,
            total: hasLocalFilter ? products.length : result.data.total,
          },
        };
      },
    }),
    getCategories: build.query({
      queryFn: async (_arg, _api, _extra, baseQuery) => {
        const result = await baseQuery("/products/category-list");
        if (result.error) return { data: mockCategories };
        const categories = Array.isArray(result.data) ? result.data : mockCategories;
        return { data: [...new Set([...categories, ...mockCategories])].sort() };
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
