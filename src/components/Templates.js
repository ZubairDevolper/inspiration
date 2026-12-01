"use client";

import { useState } from "react";
import Image from "next/image";
import {
  MdOutlineKeyboardArrowLeft,
  MdOutlineKeyboardArrowRight,
} from "react-icons/md";

const TEMPLATES = [
  { title: "Epoch Agency", category: "Business", image: "/imgi_10_1781-m.png" },
  { title: "Neptune Store", category: "Store", image: "/imgi_2_1791-m.png" },
  { title: "Literacy Blog", category: "Personal", image: "/imgi_3_1809-m.png" },
  { title: "Portfolio", category: "Portfolio", image: "/imgi_4_1896-m.png" },
  { title: "Night Market", category: "Event", image: "/imgi_5_1815-m.png" },
  { title: "Zen Health", category: "Health", image: "/imgi_6_1895-m.png" },
  { title: "Bright Café", category: "Restaurant", image: "/imgi_7_1808-m.png" },
  { title: "Urban Fitness", category: "Fitness", image: "/imgi_8_1778-m.png" },
  { title: "Sky Travel", category: "Travel", image: "/imgi_9_1899-m.png" },
];

const VISIBLE = 3;

export default function Templates() {
  const [index, setIndex] = useState(0);
  const maxIndex = TEMPLATES.length - VISIBLE;

  const prev = () => setIndex((i) => Math.max(i - 1, 0));
  const next = () => setIndex((i) => Math.min(i + 1, maxIndex));

  return (
    <section id="templates" className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-0">
        <div data-aos="fade-left">
          <h2 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
            Website templates, made easy.
          </h2>
          <p className="mt-4 max-w-2xl text-lg text-gray-600">
            Explore responsive, stunning customizable website template designs
            tailored to thrive in your industry.
          </p>
          <div className="mt-4 flex items-center justify-between">
            <a
              href="#"
              className="inline-flex items-center justify-center gap-1 text-lg font-semibold text-blue-500 underline decoration-dotted underline-offset-8 transition-colors"
            >
              Create Your Website Now
              <MdOutlineKeyboardArrowRight size={25} />
            </a>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={prev}
                aria-label="Previous templates"
                className="flex size-10 items-center justify-center rounded-full border border-gray-300 text-gray-600 transition-colors hover:border-blue-600 hover:text-blue-600 disabled:cursor-not-allowed disabled:opacity-40"
                disabled={index === 0}
              >
                <MdOutlineKeyboardArrowLeft size={24} />
              </button>
              <button
                type="button"
                onClick={next}
                aria-label="Next templates"
                className="flex size-10 items-center justify-center rounded-full border border-blue-600 text-blue-600 transition-colors hover:bg-blue-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40"
                disabled={index === maxIndex}
              >
                <MdOutlineKeyboardArrowRight size={24} />
              </button>
            </div>
          </div>
        </div>

        <div data-aos="fade-right" data-aos-delay="200" className="mt-10 overflow-hidden">
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{ transform: `translateX(-${index * (100 / VISIBLE)}%)` }}
          >
            {TEMPLATES.map((template) => (
              <div
                key={template.title}
                className="w-[calc(100%/3)] shrink-0 px-3"
              >
                <a
                  href="#"
                  className="group block overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg"
                >
                  <div className="relative aspect-[5/3] w-full overflow-hidden">
                    <Image
                      src={template.image}
                      alt={template.title}
                      width={480}
                      height={308}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex items-center justify-between p-4">
                    <p className="text-sm font-semibold text-gray-900">
                      {template.title}
                    </p>
                    <span className="text-xs font-medium text-blue-600">
                      {template.category}
                    </span>
                  </div>
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
