"use client";

import { useState } from "react";
import Link from "next/link";
import { PiMountains } from "react-icons/pi";
import { FaBars, FaXmark, FaXTwitter } from "react-icons/fa6";
import { IoLogoYoutube } from "react-icons/io";
import { TiSocialFacebook } from "react-icons/ti";
import Buttons from "@/components/Buttons";

const NAV_LINKS = [
  { label: "Free Websites", href: "#" },
  { label: "Domain Name", href: "#domain" },
  { label: "Website Builder", href: "#builder" },
  { label: "Templates", href: "#templates" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
];

const SOCIAL_LINKS = [
  { name: "Facebook", icon: <TiSocialFacebook /> },
  { name: "X", icon: <FaXTwitter /> },
  { name: "YouTube", icon: <IoLogoYoutube /> },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-[80] w-full border-b border-gray-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-1">
          <a
            href="#"
            className="flex items-center gap-2"
            aria-label="Inspirations"
          >
            <span className="flex size-8 items-center justify-center rounded-lg bg-blue-600 text-white">
              <PiMountains />
            </span>
            <span className="text-xl font-bold text-gray-900">
              Inspirations
            </span>
          </a>

          <nav
            className="hidden items-center gap-8 lg:flex"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="relative inline-block text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 after:absolute 
              after:-bottom-1 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:bg-gray-500 after:transition-transform after:duration-300 hover:after:scale-x-100"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden items-center gap-4 lg:flex">
            <Link
              href="/login"
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-medium text-gray-700 transition-colors hover:text-gray-900"
            >
              Log In
            </Link>
            <Buttons href="/signup" target="_blank" rel="noopener noreferrer" />
          </div>

          <button
            type="button"
            className="inline-flex size-10 items-center justify-center rounded-lg border border-gray-200 text-gray-700 transition-colors hover:bg-gray-100 hover:text-blue-600 lg:hidden"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
          >
            {open ? <FaXmark size={20} /> : <FaBars size={20} />}
          </button>
        </div>
      </header>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-x-0 bottom-0 top-16 z-[60] bg-red-100 backdrop-blur-sm lg:hidden"
        />
      )}

      <aside
        className={`fixed bottom-0 right-0 top-16 z-[70] flex w-[400px] max-w-[80vw] flex-col shadow-2xl transition-[transform,visibility] duration-300 ease-in-out lg:hidden ${
          open
            ? "translate-x-0 visible"
            : "pointer-events-none translate-x-full invisible"
        }`}
        aria-label="Mobile sidebar"
        aria-hidden={!open}
      >
        <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
          <span className="flex items-center gap-2">
            <span className="flex size-8 items-center justify-center rounded-lg bg-blue-600 text-white">
              <PiMountains />
            </span>
            <span className="text-lg font-bold text-gray-900">
              Inspirations
            </span>
          </span>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex size-9 items-center justify-center rounded-lg text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900"
          >
            <FaXmark size={20} />
          </button>
        </div>

        <nav
          className="flex-1 space-y-3 overflow-y-auto px-3 py-6"     
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link, index) => (    
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setOpen(false)}
              className={`group flex items-center rounded-xl px-4 py-3 text-lg font-semibold text-gray-700 transition-all duration-300 hover:bg-blue-50 hover:text-blue-600 ${
                open ? "translate-x-0 opacity-100" : "translate-x-6 opacity-0"
              }`}
              style={{
                transitionDelay: open ? `${100 + index * 60}ms` : "0ms",
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="border-t border-gray-100 px-5 py-6">
          <Link
            href="/login"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}    
            className="block rounded-lg px-3 py-2 text-center text-xl font-semibold text-gray-700 transition-colors hover:bg-gray-50"
          >
            Log In
          </Link>
          <div onClick={() => setOpen(false)}>
            <Buttons href="/signup" target="_blank" rel="noopener noreferrer" />
          </div>
          <div className="mt-6 flex justify-center gap-2">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.name}
                href="#"
                aria-label={social.name}
                className="flex size-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-colors hover:bg-blue-600 hover:text-white"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>
      </aside>
    </>
  );
}
