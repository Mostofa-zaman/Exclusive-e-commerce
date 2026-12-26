"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { allIcon } from "@/helpers/IconProvider";
import { menuItems } from "@/helpers/ProjectArrays";
import Container from "@/components/common/Container";
import CartDrawer from "@/components/common/CartDrawer";
import { useAppDispatch, useAppSelector, useToast } from "@/redux/hooks";
import { selectCartCount } from "@/redux/slices/cartSlice";
import { selectWishlistItems } from "@/redux/slices/wishlistSlice";
import { selectIsAuthenticated, selectUser, logout } from "@/redux/slices/authSlice";
import { useGetProductsQuery } from "@/redux/api/productApi";
import { formatPrice, getDiscountedPrice } from "@/utils/format";

const Badge = ({ count }) =>
  count > 0 ? (
    <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 text-[10px] bg-[#DB4444] text-white rounded-full inline-flex items-center justify-center">
      {count > 99 ? "99+" : count}
    </span>
  ) : null;

const SearchBox = ({ onNavigate }) => {
  const router = useRouter();
  const [query, setQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);

  const { data } = useGetProductsQuery(
    { search: query.trim(), limit: 4 },
    { skip: query.trim().length < 2 }
  );

  const submit = (e) => {
    e.preventDefault();
    const q = query.trim();
    setShowSuggestions(false);
    onNavigate?.();
    router.push(q ? `/product?search=${encodeURIComponent(q)}` : "/product");
  };

  return (
    <div className="relative w-full md:w-[180px] lg:w-[260px]">
      <form onSubmit={submit} role="search">
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowSuggestions(true);
          }}
          onFocus={() => setShowSuggestions(true)}
          onBlur={() => setTimeout(() => setShowSuggestions(false), 150)}
          placeholder="Search products..."
          aria-label="Search products"
          className="w-full py-2 pl-4 pr-10 border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#DB4444]"
        />
        <button
          type="submit"
          aria-label="Submit search"
          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-600 hover:text-[#DB4444] cursor-pointer"
        >
          {allIcon.searchIcon}
        </button>
      </form>

      {showSuggestions && query.trim().length >= 2 && (
        <div className="absolute left-0 right-0 top-full mt-2 z-50 rounded-lg border bg-white shadow-xl overflow-hidden">
          {data?.products?.length ? (
            <ul>
              {data.products.map((product) => (
                <li key={product.id}>
                  <Link
                    href={`/product/${product.id}`}
                    onClick={() => {
                      setShowSuggestions(false);
                      setQuery("");
                      onNavigate?.();
                    }}
                    className="flex items-center gap-3 px-3 py-2 hover:bg-gray-50"
                  >
                    <img
                      src={product.thumbnail}
                      alt={product.title}
                      className="h-10 w-10 object-contain rounded bg-[#F5F5F5]"
                    />
                    <span className="flex-1 min-w-0">
                      <span className="block truncate text-xs font-medium">
                        {product.title}
                      </span>
                      <span className="text-xs text-[#DB4444]">
                        {formatPrice(getDiscountedPrice(product))}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          ) : (
            <p className="px-3 py-3 text-xs text-gray-500">
              No matching products. Press Enter to search all.
            </p>
          )}
        </div>
      )}
    </div>
  );
};

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const cartCount = useAppSelector(selectCartCount);
  const wishlistCount = useAppSelector(selectWishlistItems).length;
  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const user = useAppSelector(selectUser);
  const dispatch = useAppDispatch();
  const toast = useToast();

  const handleLogout = () => {
    dispatch(logout());
    setUserMenuOpen(false);
    toast("You have been logged out.", "info");
  };

  return (
    <>
      <nav className="border-b bg-white relative z-40">
        <Container>
          <div className="flex items-center justify-between py-4 gap-4">
            <Link href="/" className="text-lg sm:text-xl font-bold hover:text-[#DB4444]">
              Exclusive
            </Link>

            <ul className="hidden md:flex items-center gap-x-8 lg:gap-x-12">
              {menuItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.path}
                    className="relative block py-[2px] text-sm lg:text-base overflow-hidden after:absolute after:content-[''] after:h-[2px] after:w-full after:bg-[#DB4444] after:bottom-0 after:-left-full hover:after:left-0 after:transition-all after:duration-300"
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            <div className="hidden md:flex items-center gap-x-5 lg:gap-x-7">
              <SearchBox />

              <ul className="flex gap-x-2 lg:gap-x-4 items-center">
                <li className="relative">
                  <Link
                    href="/wishlist"
                    aria-label="Wishlist"
                    className="relative p-2 lg:p-3 rounded-full hover:bg-gray-100 transition text-lg flex items-center justify-center"
                  >
                    {allIcon.navIcon[0].icon}
                    <Badge count={wishlistCount} />
                  </Link>
                </li>

                <li className="relative">
                  <button
                    type="button"
                    aria-label="Open cart"
                    onClick={() => setCartOpen(true)}
                    className="relative cursor-pointer p-2 lg:p-3 rounded-full hover:bg-gray-100 transition text-lg flex items-center justify-center"
                  >
                    {allIcon.navIcon[1].icon}
                    <Badge count={cartCount} />
                  </button>
                </li>

                <li className="relative">
                  <button
                    type="button"
                    aria-label="Account menu"
                    onClick={() => setUserMenuOpen((open) => !open)}
                    className="relative cursor-pointer p-2 lg:p-3 rounded-full hover:bg-gray-100 transition text-lg flex items-center justify-center"
                  >
                    {allIcon.navIcon[2].icon}
                  </button>

                  {userMenuOpen && (
                    <div className="absolute right-0 mt-2 w-52 rounded-lg border bg-white shadow-xl py-2 z-50">
                      {isAuthenticated ? (
                        <>
                          <p className="px-4 py-2 text-sm font-semibold border-b truncate">
                            Hi, {user?.name}
                          </p>
                          <Link
                            href="/my-account"
                            onClick={() => setUserMenuOpen(false)}
                            className="block px-4 py-2 text-sm hover:bg-gray-100"
                          >
                            My Account
                          </Link>
                          <Link
                            href="/my-account?tab=orders"
                            onClick={() => setUserMenuOpen(false)}
                            className="block px-4 py-2 text-sm hover:bg-gray-100"
                          >
                            My Orders
                          </Link>
                          <button
                            type="button"
                            onClick={handleLogout}
                            className="w-full text-left cursor-pointer px-4 py-2 text-sm text-[#DB4444] hover:bg-gray-100"
                          >
                            Log Out
                          </button>
                        </>
                      ) : (
                        <>
                          <Link
                            href="/login"
                            onClick={() => setUserMenuOpen(false)}
                            className="block px-4 py-2 text-sm hover:bg-gray-100"
                          >
                            Log In
                          </Link>
                          <Link
                            href="/signup"
                            onClick={() => setUserMenuOpen(false)}
                            className="block px-4 py-2 text-sm hover:bg-gray-100"
                          >
                            Sign Up
                          </Link>
                        </>
                      )}
                    </div>
                  )}
                </li>
              </ul>
            </div>

            <button
              type="button"
              aria-label="Toggle menu"
              onClick={() => setMenuOpen((open) => !open)}
              className="md:hidden text-2xl cursor-pointer"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>

          {menuOpen && (
            <div className="md:hidden pb-4 space-y-4">
              <ul className="flex flex-col gap-1">
                {menuItems.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.path}
                      onClick={() => setMenuOpen(false)}
                      className="block py-2 text-sm border-b"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>

              <SearchBox onNavigate={() => setMenuOpen(false)} />

              <ul className="flex gap-3 items-center justify-start">
                <li className="relative">
                  <Link
                    href="/wishlist"
                    aria-label="Wishlist"
                    onClick={() => setMenuOpen(false)}
                    className="relative p-3 rounded-full hover:bg-gray-100 text-xl"
                  >
                    {allIcon.navIcon[0].icon}
                    <Badge count={wishlistCount} />
                  </Link>
                </li>
                <li className="relative">
                  <button
                    type="button"
                    aria-label="Open cart"
                    onClick={() => {
                      setMenuOpen(false);
                      setCartOpen(true);
                    }}
                    className="relative cursor-pointer p-3 rounded-full hover:bg-gray-100 text-xl"
                  >
                    {allIcon.navIcon[1].icon}
                    <Badge count={cartCount} />
                  </button>
                </li>
                <li>
                  <Link
                    href={isAuthenticated ? "/my-account" : "/login"}
                    aria-label="Account"
                    onClick={() => setMenuOpen(false)}
                    className="p-3 rounded-full hover:bg-gray-100 text-xl inline-flex"
                  >
                    {allIcon.navIcon[2].icon}
                  </Link>
                </li>
              </ul>
            </div>
          )}
        </Container>
      </nav>

      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  );
};

export default Navbar;
