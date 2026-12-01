import { MdOutlineKeyboardArrowRight } from "react-icons/md";

import Image from "next/image";

export default function Multilingual() {
  return (
    <section className="bg-gray-200">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-0">
        <div className="items-center text-center">
          <div data-aos="zoom-in-down">
            <h2 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
              Reach international heights with multilingual sites.
            </h2>
            <p className="mt-5 text-lg font-medium leading-relaxed text-gray-600">
              Ready to expand globally? Elite plans and above allow you to
              easily cater to site visitors from across the pond. Our website
              platform allows you to create a multi-language website so visitors
              never miss a beat — no matter where they are.
            </p>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-1 text-lg font-semibold text-blue-500 
              underline decoration-dotted underline-offset-8 transition-colors my-10"
            >
              Create My Multilingual Site   
              <MdOutlineKeyboardArrowRight size={25} />
            </a>
          </div>

          <div data-aos="flip-up" data-aos-delay="200" className="mx-auto w-full">
            <div className="overflow-hidden">
              <Image
                src="/imgi_29_multilingualimg.webp"
                alt="Multilingual website preview"
                width={600}
                height={800}
                className="aspect-[13/6] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
