"use client";

import { useState } from "react";
import { FaPlus, FaXmark } from "react-icons/fa6";

const FAQS = [
  {
    question: "Do I really get a professional free website with my domain name?",
    answer:
      "Yes! The Essential plan is available for customers registering a new, available domain name. It includes a website builder with your domain name registration, at no extra charge. You even get a domain email for a completely professional online presence - the best deal on the market.",
  },
  {
    question: "Who is eligible to get a free website and email?",
    answer:
      "Any customer registering a new, available domain name will get a free website and email!",
  },
  {
    question: "Do I need a domain name?",
    answer:
      "Yes, every website on the internet needs its own domain name for visitors to be able to find it. A custom domain name can make your website look professional online. It builds your brand, makes your website more memorable, and helps visitors find you online.",
  },
  {
    question: "How do I get custom domain emails?",
    answer:
      "Using your custom domain name in your email address (info@yourdomainname.com) can build your brand and create a sense of trust with customers. When you register a domain name with our Essential plan, you'll get a professional email at your domain name for free!",
  },
  {
    question: "Why is Inspirations the best choice to make my website?",
    answer:
      "With Inspirations, experience the freedom to create a unique and professional website on your own. Choose from professional layouts, free stock photos, free secure web hosting, and a committed support team. You can even make an online store for free, plus get a professional email.",
  },
  {
    question: "How do I make my website mobile friendly?",
    answer:
      "All websites made with Inspirations are responsive, which means they are automatically optimized for both mobile and desktop devices! Your website will provide your visitors an amazing user experience, whether they're viewing on their phones or on a computer.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="bg-gray-200">
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-0">  
        <h2
          data-aos="zoom-in"
          className="text-center text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl"
        >
          FAQs
        </h2>

        <div className="mt-10 space-y-3">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={faq.question}
                data-aos="fade-up"
                data-aos-delay={index * 80}
                className="overflow-hidden rounded-xl border border-gray-200 bg-white"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left "
                  aria-expanded={isOpen}
                >
                  <span className="text-lg font-bold text-gray-900 cursor-pointer">  
                    {faq.question}
                  </span>
                  {isOpen ? (
                    <FaXmark className="size-5 shrink-0 text-gray-500" />
                  ) : (
                    <FaPlus className="size-5 shrink-0 text-gray-500" />
                  )}
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="border-t border-gray-100 px-5 py-4">
                      <p className="text-sm leading-relaxed text-gray-600 font-bold">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}