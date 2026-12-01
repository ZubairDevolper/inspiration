import Image from "next/image";
import { MdOutlineKeyboardArrowRight } from "react-icons/md";

const STEPS = [
  {
    title: "1. Start with a stunning theme",
    description:
      "Our layouts make it simple to get started. Fresh designs make it easy to make a beautiful, responsive website for any industry.",
  },
  {
    title: "2. Customize with your own content",
    description:
      "Add and customize sections. Choose font pairings, add images, and customize with your own text to make your website your own.",
  },
  {
    title: "3. Be found online",
    description:
      "Grow your audience with your perfect domain name, SEO tools, social media and third party features.",
  },
];

export default function DreamIt() {
  return (
    <section className="bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-0">
        <h2
          data-aos="fade-down"
          className="text-cente text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl"
        >
          Dream it, build it.
        </h2>
        <div className="mt-12 grid items-center gap-20 lg:grid-cols-2">
          <div
            data-aos="zoom-in"    
            className="relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-xl"
          >
            <Image
              src="/imgi_64_dreamit-v2x.webp"
              alt="Website design preview"
              width={480}   
              height={308} 
              className="h-auto w-full"
            />
          </div>

          <div data-aos="fade-up" data-aos-delay="150">
            {STEPS.map((step) => (
              <div key={step.title} className="mb-6">
                <h3 className="text-xl font-bold text-gray-900">
                  {step.title}
                </h3>
                <p className="mt-3 text-base leading-relaxed text-gray-600 font-semibold">
                  {step.description}
                </p>
              </div>
            ))}

            <a
              href="#"
              className="mt-4 inline-flex items-center justify-center gap-1 py-3 text-lg font-semibold text-blue-500 underline decoration-dotted  underline-offset-8 transition-colors"
            >
              Make Free Website Now  
              <MdOutlineKeyboardArrowRight size={25} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
