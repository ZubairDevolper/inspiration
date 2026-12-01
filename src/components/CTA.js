import { FaArrowRightLong } from "react-icons/fa6";

export default function CTA() {
  return (
    <section className="bg-[#404040]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-0">
        <div className="mx-auto max-w-5xl flex flex-col justify-center items-center text-center">
          <h2
          data-aos="zoom-in-up"
          className="text-3xl font-semibold tracking-tight text-white sm:text-4xl"
        >
            Everything you need to build your website.
          </h2>
          <p
            data-aos="fade-up"
            data-aos-delay="150"
            className="mt-5 text-lg font-bold leading-relaxed text-white"
          >
            Start with our free trial and experience everything you need to
            build your website, with no credit card required. When youre
            ready to grow, our premium plans offer additional features and
            flexibility to support your business.
          </p>
          <div data-aos="fade-up" data-aos-delay="300" className="mt-8 flex flex-col gap-4">
            <a
              href="#"
              className="rounded-lg bg-white px-8 py-3 text-sm font-semibold text-black transition-colors hover:bg-blue-50"
            >
              Create Free Website   
            </a>
            <a
              href="#"     
              className="inline-flex items-center justify-center gap-1 text-base font-semibold text-white 
               underline decoration-dotted underline-offset-8 transition-colors my-2 hover:text-blue-500"
            >
              See How Our Website Builder Works
              <FaArrowRightLong size={20} className="ml-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
