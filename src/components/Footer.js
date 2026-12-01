import { FaXTwitter } from "react-icons/fa6";
import { IoLogoYoutube } from "react-icons/io";
import { TiSocialFacebook } from "react-icons/ti";

const FOOTER_LINKS = {
  Product: [
    "Website Templates",
    "Website Builder",
    "Online Store Builder",
    "Online Scheduling",
    "Multilingual Website",
    "Domain Name",
    "Plans & Pricing",
  ],
  Features: [
    "Quick-launch Templates",
    "Mobile-Friendly Editor",
    "Mobile Responsive Websites",
    "Free Stock Images",
    "Smart SEO Tools",
    "Social Media Integrations",
    "Contact Forms",
  ],
  Company: [
    "Our Blog",
    "About Us",
    "Careers",
    "Press and Updates",
    "Contact Us",
    "Reviews",
    "Privacy Policy",
  ],
  Support: [
    "Resources",
    "Website Builder Articles",
    "Learning Center",
    "Domain Extension Directory",
    "FAQ",
    "Forgot Password",
  ],
};

const SOCIAL_LINKS = [
  {
    name: "Facebook",
    href: "#",
  },
  {
    name: "X",
    href: "#",
  },
  {
    name: "YouTube",
    href: "#",
  },
];  

export default function Footer() {
  const groups = Object.entries(FOOTER_LINKS);

  return (
    <footer className="bg-white text-gray-600">
      <div className="mx-auto max-w-full px-4 py-16 sm:px-6 ">
        <div>
          <div className="grid grid-cols-2 gap-8  sm:grid-cols-4">
            {groups.map(([group, links], index) => (
              <div key={group} data-aos="fade-up" data-aos-delay={index * 100}>
                <h3 className="text-sm font-bold uppercase tracking-wider text-gray-900">
                  {group}
                </h3>
                <ul className="mt-4 space-y-2">
                  {links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="relative inline-block text-base font-semibold text-gray-500 transition-colors hover:text-black after:absolute after:-bottom-0.5 after:left-0 after:w-full after:origin-center after:scale-x-0 after:border-b-2 after:border-black after:transition-transform after:duration-300 hover:after:scale-x-100"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div
          data-aos="fade-in"
          data-aos-delay="300"
          className="mt-12 flex flex-col items-center justify-center gap-4 border-t border-gray-200 pt-8"
        >
          <p className="text-sm text-gray-500">
            Copyright © 2004-2026 Inspirations Solutions Inc. All Rights
            Reserved.
          </p>
          <div className="flex gap-2">
            <a className="flex size-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-colors hover:bg-[#1877F2] cursor-pointer hover:text-white">
              <TiSocialFacebook />
            </a>
            <a className="flex size-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-colors hover:bg-[#1DA1F2] cursor-pointer hover:text-white">
              <FaXTwitter />
            </a>
            <a className="flex size-9 items-center justify-center rounded-full bg-gray-100 text-gray-600 transition-colors hover:bg-[#E4405F] cursor-pointer hover:text-white">
              <IoLogoYoutube />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
