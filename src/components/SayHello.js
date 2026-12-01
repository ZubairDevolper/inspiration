import Image from "next/image";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";

export default function SayHello() {
  return (
    <section className="bg-[#D9F0EC]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-0">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div
            data-aos="flip-right"
            className="mx-auto w-full max-w-lg"
          >   
            <div className="overflow-hidden">
              <Image
                src="/imgi_78_dragdrop.webp"
                alt="Drag and drop website builder"
                width={600}
                height={400}
                className="w-full object-cover"
              />
            </div>
          </div>

          <div data-aos="fade-up" data-aos-delay="200">
            <h2 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">   
              Hands down, the easiest way to make a website.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-black">
              Start with a ready-to-go template to get online right away! Just
              add your content and choose premade sections to quickly launch
              your online presence for any industry. Explore online store
              features, social media integrations, contact forms and more. A few
              clicks later, you&apos;re online with a responsive website for all
              devices.
            </p>
            <a
              href="#"
              className="mt-4 inline-flex items-center justify-center gap-1  py-3 text-lg font-semibold text-blue-500 underline decoration-dotted  underline-offset-8 transition-colors"
            >
              Build My Free Website
              <MdOutlineKeyboardArrowRight size={25} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
