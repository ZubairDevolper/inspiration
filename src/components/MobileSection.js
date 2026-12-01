import Image from "next/image";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";     

export default function MobileSection() {
  return (
    <section className="bg-gray-100">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-0">
        <div className="grid gap-12 lg:grid-cols-5">
          <div data-aos="fade-right" className="lg:col-span-2">
            <h2 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
              Build on the go, right from your phone.
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-gray-600">
              Don&apos;t want to log onto a computer? You can create a
              professional website on any desktop or smart device (and your
              website will be optimized for both desktop and mobile devices!).
            </p>
            <a
              href="#"
              className="inline-flex items-center justify-center gap-1 mt-5 text-lg font-semibold text-blue-500 underline decoration-dotted underline-offset-8 transition-colors"
            >
              Build Your Website Now
              <MdOutlineKeyboardArrowRight size={25} />  
            </a>
          </div>

          <div data-aos="fade-left" data-aos-delay="200" className="lg:col-span-3">
            <div className="grid grid-cols-3 gap-4">
              <div
                data-aos="zoom-in-right"
                data-aos-delay="300"
                className="overflow-hidden rounded-2xl bg-gray-100 shadow-lg"
              >
                <Image
                  src="/imgi_25_onthego1.webp"
                  alt="Mobile preview one"
                  width={280}
                  height={180}
                  className="aspect-[5/11] w-full object-cover"
                />
              </div>
              <div
                data-aos="zoom-in-up"
                data-aos-delay="450"
                className="overflow-hidden rounded-2xl bg-gray-100 shadow-lg"
              >
                <Image
                  src="/imgi_26_onthego2.webp"
                  alt="Mobile preview two"
                  width={280}
                  height={180}
                  className="aspect-[5/11] w-full object-cover"
                />
              </div>
              <div
                data-aos="zoom-in-left"
                data-aos-delay="600"
                className="overflow-hidden rounded-2xl bg-gray-100 shadow-lg"
              >
                <Image
                  src="/imgi_27_onthego3.webp"
                  alt="Mobile preview three"
                  width={280}
                  height={180}
                  className="aspect-[5/11] w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
