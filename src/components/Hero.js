"use client";

import { useState } from "react";
import Image from "next/image";
import {
  FaCartShopping,
  FaCalendarCheck,
  FaEnvelope,
  FaServer,
} from "react-icons/fa6";

const DOMAIN_EXTENSIONS = [
  { ext: ".com", price: "$14.77/year" },
  { ext: ".net", price: "$15.77/year" },
  { ext: ".org", price: "$16.77/year" },
  { ext: ".us", price: "$8.77/year" },
  { ext: ".co.uk", price: "$8.77/year" },
  { ext: ".me", price: "$24.77/year" },
  { ext: ".com", price: "$14.77/year" },
  { ext: ".net", price: "$15.77/year" },
  { ext: ".org", price: "$16.77/year" },
  { ext: ".us", price: "$8.77/year" },
  { ext: ".co.uk", price: "$8.77/year" },
  { ext: ".me", price: "$24.77/year" },
];

const HERO_POINTS = [
  {
    text: (
      <>
        <strong>Ecommerce-ready</strong> to launch and grow your online store
      </>
    ),
    Icon: FaCartShopping,
  },
  {
    text: (
      <>
        <strong>Accept online bookings</strong> with ease
      </>
    ),
    Icon: FaCalendarCheck,
  },
  {
    text: (
      <>
        <strong> Custom domain email</strong> included at no extra cost
      </>
    ),
    Icon: FaEnvelope,
  },
  {
    text: (
      <>
        <strong>Free hosting optimized</strong>for speed, security & SEO
      </>
    ),
    Icon: FaServer,
  },
];

export default function Hero() {
  const [query, setQuery] = useState("");
   
  return (
    <section className="bg-[#EAF1F1]">
      <div className="mx-auto max-w-full px-4 sm:px-6 lg:px-0">       
        <div className="grid items-center gap-12 pb-16 pt-12 lg:grid-cols-2 lg:pt-20">    
          <div
            data-aos="zoom-in-right"      
            className="relative mx-auto w-full max-w-lg lg:max-w-none"
          >
            <div className="overflow-hidden">
              <Image
                src="/imgi_6_img_hero2.webp"
                alt="Website building preview in Inspirations"
                width={1920}
                height={1080}
                priority
                className="h-auto w-full"  
              />   
            </div>
          </div>

          <div
            data-aos="zoom-in-left"
            className="flex flex-col items-center text-center lg:items-start lg:text-left"
          >
            <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              Buy a <span className="text-blue-600">domain name</span>, get a
              FREE website and email
            </h1>

            <p className="mt-5 text-lg text-gray-600">
              Get a website and custom email for
              <span className="font-semibold bg-yellow-300 px-2 text-black">
                FREE
              </span>
              <span className="line-through"> ($72 value) </span> when you
              register a domain name.
            </p>

            <ul className="mt-6 flex flex-col items-start gap-2 text-left text-sm text-gray-700 sm:text-base">
              {HERO_POINTS.map(({ text, Icon }) => (   
                <li key={text} className="flex items-center gap-2">
                  <Icon className="size-5 shrink-0 text-black bg-white" />
                  {text}
                </li>
              ))}
            </ul>

            <div className="mt-8 w-full max-w-2xl">
              <div className="flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-3 shadow-sm sm:flex-row">
                <div className="flex flex-1 items-center gap-3 rounded-lg px-3">
                  <svg
                    className="size-5 text-gray-400"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  ></svg>
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Enter your desired domain name"
                    className="w-full bg-transparent py-2 text-gray-900 outline-none placeholder:text-gray-400"
                  />
                </div>
                <button
                  type="button"
                  className="rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 cursor-pointer"
                >
                  Search Domains
                </button>
              </div>
              <p className="mt-3 text-sm text-gray-500">
                Or, start with a{" "}
                <a
                  href="#"
                  className="font-medium text-blue-600 hover:underline"
                >
                  free website
                </a>{" "}
                first. No credit card required.
              </p>
            </div>

            <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
              <svg
                className="size-5 text-amber-500"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
              </svg>
              4.6 out of 5 stars · 162,000+ Reviews
            </div>
            <p className="mt-1 text-sm text-gray-500">
              Trusted by 3 million users over 10+ years.
            </p>
          </div>
        </div>

        <div data-aos="fade-up" data-aos-delay="200" id="domain" className="overflow-hidden pb-16">
          <div className="marquee-track flex w-max bg-[#F3F7F7]">
            {[...DOMAIN_EXTENSIONS, ...DOMAIN_EXTENSIONS].map((item, index) => (
              <div    
                key={`${item.ext}-${index}`}
                className="mr-3 w-28 shrink-0 px-4 py-2 text-center"
              >
                <p className="text-sm font-bold text-blue-600">{item.ext}</p>
                <p className="text-xs text-gray-600">{item.price}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
