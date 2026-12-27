"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { z } from "zod";
import Container from "@/components/common/Container";
import { allIcon } from "@/helpers/IconProvider";
import { footerLinks } from "@/helpers/ProjectArrays";
import allImages from "@/helpers/imageProvider";
import { useToast } from "@/redux/hooks";

const emailSchema = z.email();

const Footer = () => {
  const { appleStore, playStore, footerQr } = allImages;
  const { send, socialLinks } = allIcon;
  const [email, setEmail] = useState("");
  const toast = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    const result = emailSchema.safeParse(email.trim());
    if (!result.success) {
      toast("Please enter a valid email address.", "error", "Newsletter");
      return;
    }
    toast("Subscribed! Your 10% off code is on its way.", "success", "Newsletter");
    setEmail("");
  };

  return (
    <footer className="bg-black text-white">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pt-16 pb-10">
          {/* NEWSLETTER */}
          <div className="lg:col-span-1">
            <Link href="/" className="text-xl font-bold">
              Exclusive
            </Link>
            <p className="py-4 font-medium text-lg">Subscribe</p>
            <p className="mb-4 text-sm text-gray-300">
              Get 10% off your first order
            </p>

            <form onSubmit={handleSubscribe} className="relative w-full max-w-[240px]">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                aria-label="Email address for newsletter"
                className="w-full py-2.5 pl-4 pr-10 rounded bg-gray-800 text-white placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-[#DB4444]"
              />
              <button
                type="submit"
                aria-label="Subscribe to newsletter"
                className="absolute right-2 top-1/2 -translate-y-1/2 cursor-pointer"
              >
                {send}
              </button>
            </form>
          </div>

          {/* ACCOUNT */}
          <div>
            <p className="text-lg font-medium mb-4">{footerLinks[0].title}</p>
            <ul className="space-y-2 text-sm text-gray-300">
              {footerLinks[0].links.map((item) => (
                <li key={item.label}>
                  <Link href={item.path} className="hover:text-white transition">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* SUPPORT */}
          <div>
            <p className="text-lg font-medium mb-4">Support</p>
            <div className="space-y-2 text-sm text-gray-300">
              <p>111 Bijoy Sarani, Dhaka</p>
              <p>
                <a href="mailto:exclusive@gmail.com" className="hover:text-white">
                  exclusive@gmail.com
                </a>
              </p>
              <p>
                <a href="tel:+8801588889999" className="hover:text-white">
                  +88015-88888-9999
                </a>
              </p>
              <p>
                <Link href="/faq" className="hover:text-white">
                  Help Center / FAQ
                </Link>
              </p>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <p className="text-lg font-medium mb-4">{footerLinks[1].title}</p>
            <ul className="space-y-2 text-sm text-gray-300">
              {footerLinks[1].links.map((item) => (
                <li key={item.label}>
                  <Link href={item.path} className="hover:text-white transition">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* DOWNLOAD APP */}
          <div>
            <p className="text-lg font-medium mb-3">Download App</p>
            <p className="text-xs text-gray-400 mb-3">
              Save $3 with App New User Only
            </p>

            <div className="flex items-center gap-3">
              <div className="relative w-14 h-14">
                <Image
                  src={footerQr}
                  alt="Download app QR code"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>
              <div className="flex flex-col gap-2">
                <div className="relative w-20 h-8">
                  <Image
                    src={playStore}
                    alt="Get it on Google Play"
                    fill
                    sizes="80px"
                    className="object-contain"
                  />
                </div>
                <div className="relative w-20 h-8">
                  <Image
                    src={appleStore}
                    alt="Download on the App Store"
                    fill
                    sizes="80px"
                    className="object-contain"
                  />
                </div>
              </div>
            </div>

            <ul className="flex gap-4 mt-5">
              {socialLinks.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={item.label}
                    className="text-white text-xl hover:text-gray-400"
                  >
                    {item.icon}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Container>

      <div className="border-t border-gray-800 py-4 text-center text-sm text-gray-400">
        © Copyright Exclusive {new Date().getFullYear()}. All rights reserved
      </div>
    </footer>
  );
};

export default Footer;
