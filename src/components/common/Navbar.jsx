"use client";

import React, { useEffect, useRef, useState } from "react";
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
    <div className="relative w-full min-w-0 lg:w-[180px] xl:w-[260px]">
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
          className="min-h-11 w-full py-2 pl-4 pr-11 border rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-[#DB4444]"
        />
        <button
          type="submit"
          aria-label="Submit search"
          className="absolute right-2 top-1/2 flex min-h-9 min-w-9 -translate-y-1/2 items-center justify-center text-gray-600 hover:text-[#DB4444] cursor-pointer"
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
  const menuButtonRef = useRef(null);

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

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key !== "Escape" || (!menuOpen && !userMenuOpen)) return;
      const shouldReturnFocus = menuOpen;
      setMenuOpen(false);
      setUserMenuOpen(false);
      if (shouldReturnFocus) menuButtonRef.current?.focus();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen, userMenuOpen]);

  return (
    <>
      <nav className="relative z-40 overflow-x-clip border-b bg-white">
        <Container>
          <div className="flex min-w-0 items-center justify-between gap-3 py-4 sm:gap-4">
            <Link href="/" className="shrink-0 text-lg font-bold hover:text-[#DB4444] sm:text-xl">
              Exclusive
            </Link>

            <ul className="hidden lg:flex items-center gap-x-6 xl:gap-x-12">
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

            <div className="hidden lg:flex items-center gap-x-4 xl:gap-x-7">
              <SearchBox />

              <ul className="flex items-center gap-x-2 xl:gap-x-4">
                <li className="relative">
                  <Link
                    href="/wishlist"
                    aria-label="Wishlist"
                    className="relative flex items-center justify-center rounded-full p-2 text-lg transition hover:bg-gray-100 xl:p-3"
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
                    className="relative flex cursor-pointer items-center justify-center rounded-full p-2 text-lg transition hover:bg-gray-100 xl:p-3"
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
                    className="relative flex cursor-pointer items-center justify-center rounded-full p-2 text-lg transition hover:bg-gray-100 xl:p-3"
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
              ref={menuButtonRef}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-controls="mobile-navigation"
              aria-expanded={menuOpen}
              onClick={() => {
                setMenuOpen((open) => !open);
                setUserMenuOpen(false);
              }}
              className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded p-2 text-2xl transition hover:bg-gray-100 lg:hidden"
            >
              {menuOpen ? "✕" : "☰"}
            </button>
          </div>

          {menuOpen && (
            <div id="mobile-navigation" className="space-y-4 border-t pb-4 pt-3 lg:hidden">
              <ul className="flex flex-col gap-1">
                {menuItems.map((item) => (
                  <li key={item.id}>
                    <Link
                      href={item.path}
                      onClick={() => setMenuOpen(false)}
                      className="block min-h-11 border-b py-3 text-sm"
                    >
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>

              <SearchBox onNavigate={() => setMenuOpen(false)} />

              <ul className="flex items-center justify-start gap-3">
                <li className="relative">
                  <Link
                    href="/wishlist"
                    aria-label="Wishlist"
                    onClick={() => setMenuOpen(false)}
                    className="relative inline-flex min-h-11 min-w-11 items-center justify-center rounded-full p-3 text-xl hover:bg-gray-100"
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
                    className="relative flex min-h-11 min-w-11 cursor-pointer items-center justify-center rounded-full p-3 text-xl hover:bg-gray-100"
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
                    className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full p-3 text-xl hover:bg-gray-100"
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
