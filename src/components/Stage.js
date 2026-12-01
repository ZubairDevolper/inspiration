import Image from "next/image";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";

export default function Stage() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-0">
        <div className="grid gap-12 lg:grid-cols-2">
          <div data-aos="fade-right">
            <h2 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
              At any stage, look like a pro from the word &quot;Go.&quot;e.
            </h2>
            <p className="mt-5 text-lg font-medium leading-relaxed text-gray-600">
              From a custom domain to professional online presence. Start with a
              designer layout, customize anything by changing text, layouts and
              images, add features to grow your business, and get found online
              on your professional domain name.
            </p>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-1 mt-5 text-lg font-semibold text-blue-500 underline decoration-dotted underline-offset-8 transition-colors"
            >
              Make My Website Now
              <MdOutlineKeyboardArrowRight size={25} />
            </a>
          </div>

          <div data-aos="flip-left" data-aos-delay="200" className="mx-auto w-full max-w-lg">
            <div className="overflow-hidden rounded-2xl bg-gray-100 shadow-lg">
              <Image
                src="/imgi_28_templates22x.webp"
                alt="Stage website preview"
                width={600}
                height={200}  
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
